# Cherry 🍒

Cherry is a lightweight, in-memory key-value store compatible with the Redis protocol. It demonstrates a clean architecture comprising a custom Java database engine and a modern web interface.

## 🏗️ Architecture

The project consists of two main components:

1.  **CherryJava (The Engine)**: A modular, RESP-compliant in-memory key-value database built from scratch in **Java SE**. It uses a `CachedThreadPool` for concurrency, supports passive/active key expiry, and implements AOF persistence for crash recovery.
2.  **CherryUI (The Interface)**: A sleek, terminal-style web application built with React and Vite. It allows users to interact with the database using standard commands directly from the browser.

---

## ✨ Core Features

*   **RESP2 Protocol Support**: Full parsing and serialization of core RESP types (Simple Strings, Errors, Integers, Bulk Strings, Arrays).
*   **High Concurrency**: Multi-threaded TCP handling utilizing Java sockets and a `CachedThreadPool` to manage concurrent client connections with minimal latency.
*   **Key Expiry & TTL**:
    *   *Passive Expiry*: Cleans expired keys on-the-fly during read requests to avoid serving stale data.
    *   *Active Expiry*: Runs a background daemon sweep every 1 second to clear expired keys and prevent memory leaks.
*   **AOF Persistence**: Records state-mutating commands to disk and replays them on startup to recover data.

---

## 🛠️ Supported Commands

| Command | Arguments | Return Type | Description |
| :--- | :--- | :--- | :--- |
| **`PING`** | `[message]` | Simple / Bulk String | Returns `PONG` or the optional message. |
| **`ECHO`** | `message` | Bulk String | Echoes back the input message. |
| **`SET`** | `key value [EX seconds] [PX ms]` | Simple String | Sets key-value with optional expiry. |
| **`GET`** | `key` | Bulk String | Retrieves the value of the key, or `nil` if expired/not found. |
| **`EXISTS`** | `key` | Integer | Returns `1` if key exists, `0` otherwise. |
| **`DEL`** | `key` | Integer | Deletes the key. Returns `1` if removed, `0` if not found. |
| **`EXPIRE`** | `key seconds` | Integer | Sets a timeout on the key in seconds. |
| **`TTL`** | `key` | Integer | Returns remaining TTL. `-1` if no TTL, `-2` if not found. |

---

## 🚀 Getting Started

To run the system, start the database engine and the frontend interface.

### Prerequisites
-   **Java JDK** (v17+)
-   **Node.js** (v18+)

### 1. Start the Database Engine (CherryJava)
```bash
cd CherryJava
# Run build and start script
run.bat
```

### 2. Start the Frontend (CherryUI)
The web interface available at `http://localhost:5173`.
```bash
cd CherryUI
npm install
npm run dev
```

---

## 📦 Docker Image (Docker Hub)

You can pull and run the engine pre-packaged from Docker Hub:

```bash
# Pull the image
docker pull mtabish/cherrydb-java:latest

# Run the container
docker run -d --name cherrydb-java -p 6379:6379 mtabish/cherrydb-java:latest
```

---

## 🔗 Connect & Test

### Connect using `redis-cli`
```bash
redis-cli -h 127.0.0.1 -p 6379
```

Test commands:
```redis
PING
SET name cherry EX 10
TTL name
GET name
```

### Protocol Test (RESP)
```bash
nc localhost 6379
```
Manual input:
```
*1\r\n$4\r\nPING\r\n
```
Expected output:
```
+PONG
```

---

## 🤝 Contributing
Contributions are welcome! Please check the issue tracker and feel free to implement new commands or enhancements.