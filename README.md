# 🔐 Password Manager

A modern, secure password management application built with React and Vite featuring a terminal/hacker aesthetic.

## Features

- ⚡ **Password Generator** — Adjustable length (8-64), uppercase, lowercase, numbers, special characters
- 📊 **Strength Meter** — Real-time 5-level analysis with shimmer animation and improvement suggestions
- 🛡️ **Secure Vault** — Save passwords with site name, username, category, and notes
- 🔍 **Search & Filter** — Search by site name, filter by 7 categories
- 📋 **Clipboard Copy** — One-click copy with fallback for older browsers
- 👁️ **Show/Hide Toggle** — Eye icon to reveal/hide passwords
- 🔒 **XOR Encryption** — Passwords encrypted with XOR + Base64 in localStorage
- 📦 **Import/Export** — JSON backup and restore with duplicate detection

## Tech Stack

- **React 18** — Functional components, hooks (useState, useMemo, useCallback, custom hooks)
- **Vite 5** — Fast build tool and dev server
- **CSS3** — Terminal/hacker aesthetic, neon glow effects, glassmorphism, animations
- **Crypto API** — XOR encryption, Base64 encoding, password strength analysis

## Getting Started

```bash
npm install
npm run dev
```

## Screenshots

> Run the project locally to see the app in action.

## License

MIT
