import { useState } from 'react';
import { projectFilters, projects } from '../data/portfolio.js';
import { SectionHeader } from './SectionHeader.jsx';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openCards, setOpenCards] = useState(new Set());

  const visibleProjects = projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter,
  );

  const toggleCard = (index) => {
    setOpenCards((current) => {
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
    <section id="projects" className="wrap reveal">
      <SectionHeader
        eyebrow="Portofolio"
        title="Proyek Analitik & Pengalaman Relevan"
        action={
          <div className="tabs" role="group" aria-label="Filter proyek">
            {projectFilters.map((filter) => (
              <button
                className={`tab${activeFilter === filter.value ? ' active' : ''}`}
                type="button"
                key={filter.value}
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="proj-grid">
        {visibleProjects.map((project) => {
          const originalIndex = projects.indexOf(project);
          const isOpen = openCards.has(originalIndex);
          const panelId = `project-detail-${originalIndex}`;

          return (
            <button
              className={`proj-card${isOpen ? ' open' : ''}`}
              type="button"
              key={project.title}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleCard(originalIndex)}
            >
              <div className={`proj-thumb ${project.thumbClass}`}>
                <span className="tag">{project.tag}</span>
                <div>
                  <div className="big">{project.shortTitle}</div>
                </div>
                <span className="arrow" aria-hidden="true">
                  +
                </span>
              </div>
              <div className="proj-body">
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="proj-chips">
                  {project.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
                <div className="proj-detail" id={panelId}>
                  <ul>
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
