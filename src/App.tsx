import { useState } from 'react';
import { faqs } from './data/faqs';
import FAQItem from './components/FAQItem';

function App() {
  const [openId, setOpenId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">FAQ Knowledge Base</p>
        <h1>Answers in one place</h1>
        <p className="lede">
          Browse the most common questions and expand an item to reveal the answer. Only one
          answer stays open at a time to keep things tidy.
        </p>
      </header>

      <main>
        <section className="faq-list" aria-label="Frequently asked questions">
          {faqs.map((item) => (
            <FAQItem
              key={item.id}
              id={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={openId === item.id}
              onToggle={handleToggle}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
