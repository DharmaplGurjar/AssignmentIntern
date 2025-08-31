import React, { useState } from 'react';

export default function AddButtonForm({ onCancel, onCreate }) {
  const [label, setLabel] = useState('Book Now');
  const [url, setUrl] = useState('tel:1234567890');
  const [kind, setKind] = useState('primary');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!label.trim() || !url.trim()) return;

    // Pass new CTA to parent
    onCreate({
      label: label.trim(),
      url: url.trim(),
      kind: kind || 'ghost', // fallback
    });

    // Reset form (optional)
    setLabel('Book Now');
    setUrl('tel:1234567890');
    setKind('primary');
  };

  return (
    <div className="modal__backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal__header">
          <h3 className="modal__title">Create CTA Button</h3>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {/* Button Text */}
          <label className="form__group">
            <span className="form__label">Button Text</span>
            <input
              className="input"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Book Now"
              required
            />
          </label>

          {/* URL / Action */}
          <label className="form__group">
            <span className="form__label">URL / Action</span>
            <input
              className="input"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="e.g. tel:1234567890 or https://…"
              required
            />
          </label>

          {/* Style */}
          <label className="form__group">
            <span className="form__label">Style</span>
            <select
              className="input"
              value={kind}
              onChange={(e) => setKind(e.target.value)}
            >
              <option value="primary">Primary</option>
              <option value="ghost">Ghost</option>
            </select>
          </label>

          {/* Actions */}
          <div className="modal__actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              Add Button
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
