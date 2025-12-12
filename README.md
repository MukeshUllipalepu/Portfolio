# Personal Portfolio Website

A modern, responsive portfolio website built with React and Vite.

## Features

- **Authentication System**: Signup, Login, and Logout with localStorage-based session management
- **Theme Toggle**: Light/Dark theme with persistent storage
- **Portfolio Sections**:
  - Hero/Introduction section with social links
  - Skills section with progress bars
  - Projects grid with cards
  - Contact form with validation
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Form Validation**: Client-side validation for all forms
- **Protected Routes**: Portfolio page requires authentication

## Tech Stack

- React 18
- React Router DOM
- Vite
- CSS Modules
- React Hooks (useState, useReducer)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Hero.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   ├── ProtectedRoute.jsx
│   └── ThemeToggle.jsx
├── pages/           # Page components
│   ├── Signup.jsx
│   ├── Login.jsx
│   ├── Portfolio.jsx
│   └── NotFound.jsx
├── context/         # React Context
│   └── ThemeContext.jsx
├── services/        # Business logic
│   ├── authService.js
│   └── portfolioData.js
├── styles/          # Global styles
│   ├── index.css
│   └── App.css
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Usage

1. **Sign Up**: Create a new account with username, email, and password
2. **Login**: Access your portfolio with your credentials
3. **Portfolio**: View your portfolio sections (Hero, Skills, Projects, Contact)
4. **Theme Toggle**: Switch between light and dark themes
5. **Contact Form**: Send messages (stored in localStorage)

## Notes

- All user data and sessions are stored in localStorage (mock backend)
- Theme preference persists across sessions
- Contact form messages are saved locally
- Portfolio data can be customized in `src/services/portfolioData.js`


