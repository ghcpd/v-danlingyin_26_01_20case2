# FAQ Knowledge Base

A single-page React application for displaying and managing FAQ items with an accordion-style interface.

## Features

- Display a list of FAQ items with questions and answers
- Click on a question to toggle answer visibility
- Only one answer can be expanded at a time (accordion behavior)
- Click an open question to collapse it
- Responsive design for mobile and desktop
- Mock data stored in code

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and development server
- **CSS3** - Styling with animations

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173` (or another port if 5173 is in use).

### Production Build

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
.
├── index.html          # Entry HTML file
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
├── src/
│   ├── main.jsx        # Application entry point
│   ├── App.jsx         # Main App component with FAQ logic
│   └── App.css         # Application styles
└── README.md           # This file
```

## How It Works

The application uses React's `useState` hook to manage which FAQ item is currently expanded. When a user clicks on a question:

1. If no item is expanded, the clicked item expands
2. If the clicked item is already expanded, it collapses
3. If a different item is expanded, it collapses and the clicked item expands

This ensures only one answer is visible at a time, providing a clean accordion interface.

## Customization

To add or modify FAQ items, edit the `faqData` array in [src/App.jsx](src/App.jsx):

```javascript
const faqData = [
  {
    id: 1,
    question: "Your question here?",
    answer: "Your answer here."
  },
  // Add more items...
]
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
