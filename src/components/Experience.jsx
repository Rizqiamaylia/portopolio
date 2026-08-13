import { useState } from 'react';
import { experiences } from '../data/portfolio.js';
import { SectionHeader } from './SectionHeader.jsx';

export function Experience() {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (index) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section id="experience" className="exp-section reveal">
      <div className="wrap">
        <SectionHeader
          eyebrow="Riwayat"
          title="Pengalaman"
          action={<div className="years-badge">Aktif berorganisasi sejak 2023</div>}
        />
        <div className="timeline">
          {experiences.map((item, index) => {
            const isOpen = openItems.has(index);
            const panelId = `experience-panel-${index}`;

            return (
              <button
                className={`t-row${isOpen ? ' open' : ''}`}
                type="button"
                key={`${item.title}-${item.period}`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
              >
                <div>
                  <h4>{item.title}</h4>
                  <div className="role">{item.role}</div>
                </div>
                <span className="t-badge">{item.type}</span>
                <span className="t-when">{item.period}</span>
                <div className="t-panel" id={panelId}>
                  <ul>
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
