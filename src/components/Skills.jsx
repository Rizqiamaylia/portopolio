import { useState } from 'react';
import { skillGroups } from '../data/portfolio.js';
import { SectionHeader } from './SectionHeader.jsx';

export function Skills() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="skills" className="wrap reveal section-compact">
      <SectionHeader eyebrow="Kompetensi" title="Keahlian" />
      <div className="skill-acc">
        {skillGroups.map((group, index) => {
          const isOpen = openIndex === index;
          const panelId = `skill-panel-${index}`;
          const titleId = `skill-title-${index}`;

          return (
            <div className={`acc-item${isOpen ? ' open' : ''}`} key={group.title}>
              <button
                className="acc-head"
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <div className="left">
                  <span className="acc-num">{String(index + 1).padStart(2, '0')}</span>
                  <h4 id={titleId}>{group.title}</h4>
                  <span className="sub">{group.subtitle}</span>
                </div>
                <div className="acc-icon" aria-hidden="true">
                  +
                </div>
              </button>
              <div
                className="acc-panel"
                id={panelId}
                role="region"
                aria-labelledby={titleId}
              >
                <div className="chips">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
