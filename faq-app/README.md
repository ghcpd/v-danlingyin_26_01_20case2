# FAQ Knowledge Base

A simple, single-page FAQ application that displays a list of frequently asked questions with expandable answers.

## Features

- **Display FAQ Items**: Shows a list of questions with their corresponding answers
- **Toggle Visibility**: Click on any question to reveal/hide its answer
- **Accordion Behavior**: Only one answer can be expanded at a time
- **Collapse on Click**: Clicking an already open question collapses it
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## Project Structure

```
faq-app/
├── index.html      # Main HTML file
├── styles.css      # Stylesheet
├── app.js          # Application logic and mock data
└── README.md       # This file
```

## How to Run

### Option 1: Open Directly in Browser

Simply double-click the `index.html` file to open it in your default web browser.

### Option 2: Using a Local Server

For the best experience, you can use a local development server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

**Using Node.js (with npx):**
```bash
npx serve .

# Then open the URL shown in the terminal
```

**Using VS Code:**
Install the "Live Server" extension, then right-click on `index.html` and select "Open with Live Server".

## Usage

1. Open the application in a web browser
2. Browse the list of FAQ questions
3. Click on any question to expand and view its answer
4. Click the same question again to collapse the answer
5. Click a different question to switch to that answer (the previous one closes automatically)

## Mock Data

The application includes 7 sample FAQ items stored directly in the JavaScript code. The data structure for each FAQ item includes:

- `id`: Unique identifier
- `question`: The FAQ question text
- `answer`: The corresponding answer text

## Browser Support

This application works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

This project is open source and available for educational purposes.
