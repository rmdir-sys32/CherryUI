# CherryDB Backend - API Specification
## Server Setup & Endpoint Documentation

---

## 📌 Overview

This document specifies the backend API server that your React frontend will communicate with. The server handles command execution, database operations, and connection management.

**Note**: You can build this using any backend framework (Node.js/Express, Python/FastAPI, Go, etc.). Below are examples in **Node.js + Express**.

---

## 🔧 Backend Technology Stack (Recommended)

- **Framework**: Express.js (Node.js)
- **Language**: JavaScript or TypeScript
- **Port**: 3001 (configurable)
- **Data Storage**: In-memory object (can be persisted with file system)

**Alternative Options**:
- Python: Flask or FastAPI
- Go: Gin or Echo
- Rust: Actix-web

---

## 🚀 Node.js/Express Backend Setup

### Step 1: Initialize Project

```bash
mkdir cherrydb-server
cd cherrydb-server
npm init -y
npm install express cors dotenv
npm install -D nodemon
```

### Step 2: Create .env File

```
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Step 3: Update package.json

```json
{
  "name": "cherrydb-server",
  "version": "1.0.0",
  "description": "CherryDB Backend Server",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  }
}
```

### Step 4: Create server.js

```javascript
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true,
}));
app.use(express.json());

// In-memory database
const database = new Map();

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ============================================
// ENDPOINTS
// ============================================

/**
 * Health Check Endpoint
 * GET /api/health
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    database: {
      keys: database.size,
    },
  });
});

/**
 * Execute Command Endpoint
 * POST /api/execute
 * 
 * Request Body:
 * {
 *   "command": "SET key value"
 * }
 */
app.post('/api/execute', (req, res) => {
  const { command } = req.body;

  if (!command) {
    return res.status(400).json({
      success: false,
      output: 'Command is required',
      type: 'error',
    });
  }

  try {
    const result = executeCommand(command.trim());
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      output: `Error: ${error.message}`,
      type: 'error',
    });
  }
});

/**
 * Get Database Stats
 * GET /api/stats
 */
app.get('/api/stats', (req, res) => {
  const stats = {
    keys_count: database.size,
    memory_used: Math.round(Buffer.byteLength(JSON.stringify(Object.fromEntries(database))) / 1024),
    uptime: Math.floor(process.uptime()),
    keys: Array.from(database.keys()),
  };
  
  res.json(stats);
});

/**
 * Clear Database
 * POST /api/clear
 */
app.post('/api/clear', (req, res) => {
  database.clear();
  res.json({
    success: true,
    output: 'Database cleared',
    type: 'success',
  });
});

// ============================================
// COMMAND EXECUTION LOGIC
// ============================================

function executeCommand(commandString) {
  const parts = commandString.split(/\s+/).filter(p => p);
  const command = parts[0]?.toUpperCase();

  if (!command) {
    return {
      success: false,
      output: 'Empty command',
      type: 'error',
    };
  }

  switch (command) {
    case 'HELLO':
      return handleHello();

    case 'PING':
      return handlePing();

    case 'SET':
      return handleSet(parts);

    case 'GET':
      return handleGet(parts);

    case 'DEL':
      return handleDel(parts);

    case 'KEYS':
      return handleKeys();

    case 'DBSIZE':
      return handleDbsize();

    case 'INFO':
      return handleInfo();

    default:
      return {
        success: false,
        output: `Unknown command: ${command}. Try HELLO, PING, SET, GET, DEL, KEYS, DBSIZE, or INFO`,
        type: 'error',
      };
  }
}

// ============================================
// COMMAND HANDLERS
// ============================================

/**
 * HELLO - Connection test
 * Usage: HELLO
 */
function handleHello() {
  return {
    success: true,
    output: '"Hello from CherryDB! You are connected to the database successfully."',
    type: 'success',
  };
}

/**
 * PING - Connection health check
 * Usage: PING
 */
function handlePing() {
  return {
    success: true,
    output: 'PONG',
    type: 'success',
  };
}

/**
 * SET - Store a key-value pair
 * Usage: SET key value
 * Usage: SET key "string with spaces"
 */
function handleSet(parts) {
  if (parts.length < 3) {
    return {
      success: false,
      output: 'Usage: SET key value',
      type: 'error',
    };
  }

  const key = parts[1];
  const value = parts.slice(2).join(' ').replace(/^"(.*)"$/, '$1');

  if (!key) {
    return {
      success: false,
      output: 'Key cannot be empty',
      type: 'error',
    };
  }

  database.set(key, value);

  return {
    success: true,
    output: `(ok) - Key '${key}' stored successfully`,
    type: 'success',
  };
}

/**
 * GET - Retrieve value of a key
 * Usage: GET key
 */
function handleGet(parts) {
  if (parts.length < 2) {
    return {
      success: false,
      output: 'Usage: GET key',
      type: 'error',
    };
  }

  const key = parts[1];
  
  if (!database.has(key)) {
    return {
      success: false,
      output: `(nil) - Key '${key}' not found`,
      type: 'warning',
    };
  }

  const value = database.get(key);
  return {
    success: true,
    output: `"${value}"`,
    type: 'success',
  };
}

/**
 * DEL - Delete a key
 * Usage: DEL key
 */
function handleDel(parts) {
  if (parts.length < 2) {
    return {
      success: false,
      output: 'Usage: DEL key',
      type: 'error',
    };
  }

  const key = parts[1];
  
  if (!database.has(key)) {
    return {
      success: false,
      output: `(integer) 0 - Key '${key}' not found`,
      type: 'warning',
    };
  }

  database.delete(key);
  return {
    success: true,
    output: `(integer) 1 - Key '${key}' deleted successfully`,
    type: 'success',
  };
}

/**
 * KEYS - List all keys
 * Usage: KEYS
 */
function handleKeys() {
  const keys = Array.from(database.keys());
  
  if (keys.length === 0) {
    return {
      success: true,
      output: '(empty list or set)',
      type: 'info',
    };
  }

  const output = keys.map(key => `"${key}"`).join(', ');
  return {
    success: true,
    output: `[${output}]`,
    type: 'success',
  };
}

/**
 * DBSIZE - Get number of keys
 * Usage: DBSIZE
 */
function handleDbsize() {
  return {
    success: true,
    output: `(integer) ${database.size}`,
    type: 'success',
  };
}

/**
 * INFO - Get database info
 * Usage: INFO
 */
function handleInfo() {
  const memoryUsed = Math.round(
    Buffer.byteLength(JSON.stringify(Object.fromEntries(database))) / 1024
  );

  const output = `
# CherryDB Server
uptime_seconds: ${Math.floor(process.uptime())}
connected_clients: 1
used_memory: ${memoryUsed}K
total_keys: ${database.size}
version: 1.0.0
  `.trim();

  return {
    success: true,
    output: output,
    type: 'info',
  };
}

// ============================================
// ERROR HANDLING
// ============================================

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    output: 'Internal server error',
    type: 'error',
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    output: 'Endpoint not found',
    type: 'error',
  });
});

// ============================================
// SERVER START
// ============================================

app.listen(PORT, () => {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`🍒 CherryDB Server`);
  console.log(`${'='.repeat(50)}`);
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`CORS Origin: ${process.env.CORS_ORIGIN || 'http://localhost:3000'}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`${'='.repeat(50)}\n`);
});
```

---

## 📡 API Endpoint Reference

### 1. Execute Command
```
POST /api/execute
Content-Type: application/json

Request:
{
  "command": "SET mykey myvalue"
}

Response Success:
{
  "success": true,
  "output": "(ok) - Key 'mykey' stored successfully",
  "type": "success"
}

Response Error:
{
  "success": false,
  "output": "Usage: SET key value",
  "type": "error"
}
```

### 2. Health Check
```
GET /api/health

Response:
{
  "status": "healthy",
  "uptime": 3600,
  "timestamp": "2025-01-29T10:30:00.000Z",
  "database": {
    "keys": 5
  }
}
```

### 3. Database Stats
```
GET /api/stats

Response:
{
  "keys_count": 5,
  "memory_used": 2,
  "uptime": 3600,
  "keys": ["key1", "key2", "key3"]
}
```

### 4. Clear Database
```
POST /api/clear

Response:
{
  "success": true,
  "output": "Database cleared",
  "type": "success"
}
```

---

## 🎯 Supported Commands

### Basic Commands

#### HELLO
```
Purpose: Test connection
Syntax: HELLO
Response: "Hello from CherryDB! You are connected to the database successfully."
Example:
  cherrydb> HELLO
  "Hello from CherryDB! You are connected to the database successfully."
```

#### PING
```
Purpose: Health check
Syntax: PING
Response: PONG
Example:
  cherrydb> PING
  PONG
```

### Key-Value Commands

#### SET
```
Purpose: Store a value
Syntax: SET key value
Syntax: SET key "string with spaces"
Response: (ok) - Key 'key' stored successfully
Examples:
  cherrydb> SET username john
  (ok) - Key 'username' stored successfully
  
  cherrydb> SET message "Hello World"
  (ok) - Key 'message' stored successfully
```

#### GET
```
Purpose: Retrieve a value
Syntax: GET key
Response: "value" or (nil) if not found
Examples:
  cherrydb> GET username
  "john"
  
  cherrydb> GET nonexistent
  (nil) - Key 'nonexistent' not found
```

#### DEL
```
Purpose: Delete a key
Syntax: DEL key
Response: (integer) 1 if deleted, 0 if not found
Examples:
  cherrydb> DEL username
  (integer) 1 - Key 'username' deleted successfully
  
  cherrydb> DEL nonexistent
  (integer) 0 - Key 'nonexistent' not found
```

### Database Commands

#### KEYS
```
Purpose: List all keys
Syntax: KEYS
Response: [list of keys] or (empty list or set)
Examples:
  cherrydb> KEYS
  ["username", "message", "counter"]
  
  cherrydb> KEYS (on empty database)
  (empty list or set)
```

#### DBSIZE
```
Purpose: Get number of keys
Syntax: DBSIZE
Response: (integer) count
Examples:
  cherrydb> DBSIZE
  (integer) 3
```

#### INFO
```
Purpose: Get server information
Syntax: INFO
Response: Multi-line information
Example:
  cherrydb> INFO
  # CherryDB Server
  uptime_seconds: 3600
  connected_clients: 1
  used_memory: 2K
  total_keys: 3
  version: 1.0.0
```

---

## 🐍 Alternative: Python FastAPI Backend

If you prefer Python, here's a FastAPI implementation:

```python
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, List, Optional
import os
from dotenv import load_dotenv
from datetime import datetime
import time

load_dotenv()

app = FastAPI(title="CherryDB Server")

# CORS Configuration
origins = os.getenv("CORS_ORIGIN", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory database
database: Dict[str, str] = {}
start_time = time.time()

# Models
class ExecuteRequest(BaseModel):
    command: str

class ExecuteResponse(BaseModel):
    success: bool
    output: str
    type: str  # 'success', 'error', 'info', 'warning'

class HealthResponse(BaseModel):
    status: str
    uptime: int
    timestamp: str
    database: dict

# Routes
@app.post("/api/execute", response_model=ExecuteResponse)
async def execute_command(req: ExecuteRequest):
    """Execute a CherryDB command"""
    command = req.command.strip()
    
    if not command:
        return ExecuteResponse(
            success=False,
            output="Command is required",
            type="error"
        )
    
    try:
        result = handle_command(command)
        return result
    except Exception as e:
        return ExecuteResponse(
            success=False,
            output=f"Error: {str(e)}",
            type="error"
        )

@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    """Check server health"""
    return HealthResponse(
        status="healthy",
        uptime=int(time.time() - start_time),
        timestamp=datetime.now().isoformat(),
        database={"keys": len(database)}
    )

@app.get("/api/stats")
async def get_stats():
    """Get database statistics"""
    return {
        "keys_count": len(database),
        "uptime": int(time.time() - start_time),
        "keys": list(database.keys())
    }

@app.post("/api/clear", response_model=ExecuteResponse)
async def clear_database():
    """Clear all database entries"""
    database.clear()
    return ExecuteResponse(
        success=True,
        output="Database cleared",
        type="success"
    )

# Command handlers
def handle_command(command_string: str) -> ExecuteResponse:
    """Parse and execute commands"""
    parts = command_string.split()
    cmd = parts[0].upper() if parts else ""
    
    if cmd == "HELLO":
        return ExecuteResponse(
            success=True,
            output='"Hello from CherryDB! Connected successfully."',
            type="success"
        )
    elif cmd == "PING":
        return ExecuteResponse(
            success=True,
            output="PONG",
            type="success"
        )
    elif cmd == "SET":
        if len(parts) < 3:
            return ExecuteResponse(
                success=False,
                output="Usage: SET key value",
                type="error"
            )
        key = parts[1]
        value = " ".join(parts[2:]).strip('"')
        database[key] = value
        return ExecuteResponse(
            success=True,
            output=f"(ok) - Key '{key}' stored successfully",
            type="success"
        )
    elif cmd == "GET":
        if len(parts) < 2:
            return ExecuteResponse(
                success=False,
                output="Usage: GET key",
                type="error"
            )
        key = parts[1]
        if key not in database:
            return ExecuteResponse(
                success=False,
                output=f"(nil) - Key '{key}' not found",
                type="warning"
            )
        return ExecuteResponse(
            success=True,
            output=f'"{database[key]}"',
            type="success"
        )
    elif cmd == "DEL":
        if len(parts) < 2:
            return ExecuteResponse(
                success=False,
                output="Usage: DEL key",
                type="error"
            )
        key = parts[1]
        if key in database:
            del database[key]
            return ExecuteResponse(
                success=True,
                output=f"(integer) 1 - Key '{key}' deleted",
                type="success"
            )
        return ExecuteResponse(
            success=False,
            output=f"(integer) 0 - Key '{key}' not found",
            type="warning"
        )
    elif cmd == "KEYS":
        if not database:
            return ExecuteResponse(
                success=True,
                output="(empty list or set)",
                type="info"
            )
        keys_str = ", ".join([f'"{k}"' for k in database.keys()])
        return ExecuteResponse(
            success=True,
            output=f"[{keys_str}]",
            type="success"
        )
    elif cmd == "DBSIZE":
        return ExecuteResponse(
            success=True,
            output=f"(integer) {len(database)}",
            type="success"
        )
    else:
        return ExecuteResponse(
            success=False,
            output=f"Unknown command: {cmd}",
            type="error"
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3001)
```

---

## 🚀 Running the Backend

### Node.js
```bash
cd cherrydb-server
npm install
npm run dev
```

### Python
```bash
pip install fastapi uvicorn python-dotenv
python server.py
```

---

## 🧪 Testing the API

### Using curl

```bash
# Test HELLO
curl -X POST http://localhost:3001/api/execute \
  -H "Content-Type: application/json" \
  -d '{"command":"HELLO"}'

# Test SET
curl -X POST http://localhost:3001/api/execute \
  -H "Content-Type: application/json" \
  -d '{"command":"SET mykey myvalue"}'

# Test GET
curl -X POST http://localhost:3001/api/execute \
  -H "Content-Type: application/json" \
  -d '{"command":"GET mykey"}'

# Health check
curl http://localhost:3001/api/health
```

### Using Postman

1. Create a new POST request
2. URL: `http://localhost:3001/api/execute`
3. Headers: `Content-Type: application/json`
4. Body (JSON):
   ```json
   {
     "command": "SET mykey myvalue"
   }
   ```
5. Send

---

## 📝 Response Types

All responses follow this structure:

```typescript
{
  success: boolean;      // True if command executed successfully
  output: string;        // Command output or error message
  type: string;          // 'success' | 'error' | 'info' | 'warning'
}
```

**Type Colors in Frontend**:
- `success`: Green (#10b981)
- `error`: Red (#ef4444)
- `info`: Blue (#3b82f6)
- `warning`: Orange (#f97316)

---

## 🔒 Security Considerations

For production:

1. **Input Validation**: Sanitize all inputs
2. **Rate Limiting**: Implement to prevent abuse
3. **Authentication**: Add API key or JWT tokens
4. **HTTPS**: Use SSL/TLS encryption
5. **Logging**: Log all commands for auditing
6. **Persistence**: Consider adding database persistence
7. **Command Restrictions**: Restrict dangerous commands in production

---

## 📊 Data Persistence (Optional)

To persist data to disk, add this to Node.js version:

```javascript
const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'data.json');

// Load from file on startup
function loadDatabase() {
  if (fs.existsSync(DB_FILE)) {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    const entries = JSON.parse(data);
    entries.forEach(([key, value]) => database.set(key, value));
  }
}

// Save to file after each change
function saveDatabase() {
  const data = Array.from(database.entries());
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Call loadDatabase() on server start
// Call saveDatabase() after each SET/DEL command
```

---

**This backend specification provides everything needed to power your CherryDB frontend application.**
