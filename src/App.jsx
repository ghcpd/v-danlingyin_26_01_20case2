import { useState } from 'react'

const faqData = [
  {
    id: 1,
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces, maintained by Meta and a community of developers. It allows developers to create reusable UI components."
  },
  {
    id: 2,
    question: "How do I install Node.js?",
    answer: "Visit nodejs.org and download the installer for your operating system. Run the installer and follow the setup wizard. After installation, verify by running 'node --version' in your terminal."
  },
  {
    id: 3,
    question: "What is the difference between let and const?",
    answer: "'let' allows you to reassign values to a variable, while 'const' creates a constant reference that cannot be reassigned. Both are block-scoped."
  },
  {
    id: 4,
    question: "What is a REST API?",
    answer: "REST (Representational State Transfer) API is an architectural style for designing networked applications. It uses HTTP methods like GET, POST, PUT, and DELETE to perform operations on resources."
  },
  {
    id: 5,
    question: "How does useState work in React?",
    answer: "useState is a React Hook that lets you add state to functional components. It returns an array with two elements: the current state value and a function to update it."
  }
]

function App() {
  const [expandedId, setExpandedId] = useState(null)

  const handleToggle = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>FAQ Knowledge Base</h1>
      </header>
      <main className="main">
        <div className="faq-list">
          {faqData.map((faq) => (
            <div key={faq.id} className="faq-item">
              <button
                className={`faq-question ${expandedId === faq.id ? 'active' : ''}`}
                onClick={() => handleToggle(faq.id)}
              >
                {faq.question}
                <span className="icon">{expandedId === faq.id ? '−' : '+'}</span>
              </button>
              {expandedId === faq.id && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
