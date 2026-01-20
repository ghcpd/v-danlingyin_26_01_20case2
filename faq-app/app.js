// Mock FAQ Data
const faqData = [
    {
        id: 1,
        question: "What is the FAQ Knowledge Base?",
        answer: "The FAQ Knowledge Base is a centralized repository of frequently asked questions and their answers. It helps users quickly find solutions to common queries without needing to contact support."
    },
    {
        id: 2,
        question: "How do I search for a specific topic?",
        answer: "Simply browse through the list of questions displayed on the page. Click on any question to reveal its answer. The questions are organized to help you find relevant information quickly."
    },
    {
        id: 3,
        question: "Can I submit a new question?",
        answer: "Currently, the FAQ Knowledge Base contains a curated set of questions and answers. If you have a question that isn't covered here, please contact our support team directly for assistance."
    },
    {
        id: 4,
        question: "How often is the FAQ updated?",
        answer: "Our FAQ Knowledge Base is regularly updated to reflect the most current information and address new questions that arise from our user community. We strive to keep all answers accurate and helpful."
    },
    {
        id: 5,
        question: "Why can I only view one answer at a time?",
        answer: "To provide a cleaner and more focused reading experience, only one answer is displayed at a time. This helps you concentrate on the information you're currently reading without distractions from other content."
    },
    {
        id: 6,
        question: "Is the FAQ available offline?",
        answer: "The FAQ Knowledge Base is a web-based application that requires an internet connection to access. However, you can bookmark specific pages or save content for offline reference using your browser's built-in features."
    },
    {
        id: 7,
        question: "How do I report an incorrect answer?",
        answer: "If you find any information that appears to be incorrect or outdated, please reach out to our support team. We appreciate your feedback and will review and update the content as needed."
    }
];

// Track currently expanded FAQ item
let expandedId = null;

// Render FAQ list
function renderFAQList() {
    const faqListElement = document.getElementById('faq-list');
    
    faqListElement.innerHTML = faqData.map(item => `
        <div class="faq-item" data-id="${item.id}">
            <button class="faq-question ${expandedId === item.id ? 'active' : ''}" 
                    onclick="toggleAnswer(${item.id})"
                    aria-expanded="${expandedId === item.id}">
                <span>${item.question}</span>
                <span class="faq-icon">+</span>
            </button>
            <div class="faq-answer ${expandedId === item.id ? 'open' : ''}">
                <div class="faq-answer-content">
                    ${item.answer}
                </div>
            </div>
        </div>
    `).join('');
}

// Toggle answer visibility
function toggleAnswer(id) {
    // If clicking the already expanded item, collapse it
    if (expandedId === id) {
        expandedId = null;
    } else {
        // Otherwise, expand the clicked item (and collapse any other)
        expandedId = id;
    }
    
    // Re-render to update the UI
    renderFAQList();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    renderFAQList();
});
