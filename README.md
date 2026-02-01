
# CherryUI 🍒

A modern, terminal-based web interface for **CherryDB**, an in-memory key-value store. This UI provides a sleek, developer-friendly way to interact with your CherryDB instance directly from the browser.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-61DAFB.svg?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF.svg?style=flat&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC.svg?style=flat&logo=tailwind-css)

## ✨ Features

- **Interactive Terminal**: A fully functional command-line interface to execute CherryDB commands.
- **Real-time Connection Status**: Visual indicator of the connection state with the CherryDB backend.
- **Modern Aesthetics**: Built with a "premium" feel, featuring:
  - Glassmorphism effects
  - Dynamic background gradients
  - Smooth animations using **Framer Motion**
  - Crisp typography (Geist Mono)
- **Responsive Design**: optimized for various screen sizes.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **HTTP Client**: [Axios](https://axios-http.com/)

## 🚀 Getting Started

Follow these steps to get the project running locally.

### Prerequisites

- **Node.js**: Ensure you have Node.js installed (v16 or higher recommended).
- **CherryDB Backend**: You need the CherryDB backend server running for the UI to connect to.

### Installation

1.  Clone the repository (if you haven't already):
    ```bash
    git clone <repository-url>
    cd CherryUI
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

This will generate static assets in the `dist` directory.

## 📂 Project Structure

```text
CherryUI/
├── src/
│   ├── assets/         # Static assets (logos, images)
│   ├── components/     # Reusable React components
│   │   └── Terminal/   # The main Terminal component
│   ├── hooks/          # Custom React hooks (e.g., useTerminal, useConnectionStatus)
│   ├── App.jsx         # Main application entry point
│   └── main.jsx        # ReactDOM rendering
├── public/             # Public static files
├── package.json        # Dependencies and scripts
├── tailwind.config.js  # Tailwind CSS configuration
└── vite.config.js      # Vite configuration
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
