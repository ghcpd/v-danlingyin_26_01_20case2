type FAQItemProps = {
  id: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: (id: number) => void;
};

function FAQItem({ id, question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <article className={`faq-item${isOpen ? ' open' : ''}`}>
      <button
        className="faq-trigger"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${id}`}
        onClick={() => onToggle(id)}
      >
        <span className="faq-question">{question}</span>
        <span aria-hidden="true" className="faq-indicator">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      {isOpen && (
        <div id={`faq-panel-${id}`} className="faq-answer" role="region" aria-live="polite">
          <p>{answer}</p>
        </div>
      )}
    </article>
  );
}

export default FAQItem;
