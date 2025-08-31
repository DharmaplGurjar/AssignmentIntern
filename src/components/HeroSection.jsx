import React, { useState } from 'react';
import AddButtonForm from './AddButtonForm.jsx';

export default function HeroSection() {
  // Initial CTA buttons
  const [ctas, setCtas] = useState([
    { id: 1, label: 'Hire Me', url: 'mailto:dhgurjar2002@gmail.com', kind: 'primary' },
    { id: 2, label: 'Download CV', url: '#', kind: 'ghost' },
  ]);

  // Modal open state
  const [open, setOpen] = useState(false);

  // Add new CTA
  const handleAddCTA = (payload) => {
    setCtas((prev) => [
      ...prev,
      { 
        id: crypto.randomUUID(), 
        label: payload.label || 'New Button', // fallback label
        url: payload.url || '#', // fallback URL
        kind: payload.kind || 'ghost', // fallback kind
      },
    ]);
    setOpen(false);
  };

  return (
    <section className="hero">
      <div className="container hero__inner">
        {/* Hero Content */}
        <div className="hero__content">
          <h1 className="hero__title">
            Hi, I’m Your Name — Frontend Developer
          </h1>
          <p className="hero__subtitle">
            I build responsive, accessible, and performant web interfaces with React.
          </p>

          {/* CTA Buttons */}
          <div className="hero__ctas">
            {ctas.map((b) => (
              <a
                key={b.id}
                href={b.url}
                className={`btn ${b.kind === 'primary' ? 'btn--primary' : 'btn--ghost'}`}
              >
                {b.label}
              </a>
            ))}

            {/* Add Button */}
            <button
              className="btn btn--add"
              onClick={() => setOpen(true)}
              aria-label="Add CTA button"
            >
              + Add Button
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero__image">
          <img src="/profile.jpg" alt="Your profile" />
        </div>
      </div>

      {/* Add Button Modal */}
      {open && (
        <AddButtonForm
          onCancel={() => setOpen(false)}
          onCreate={handleAddCTA}
        />
      )}
    </section>
  );
}

