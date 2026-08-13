import { certificates } from '../data/portfolio.js';
import { SectionHeader } from './SectionHeader.jsx';

export function Certifications() {
  return (
    <section className="wrap reveal section-compact">
      <SectionHeader eyebrow="Penunjang" title="Sertifikasi & Pelatihan" />
      <div className="cert-grid">
        {certificates.map((group) => (
          <div className="cert-card" key={group.title}>
            <h5>{group.title}</h5>
            <ul className="cert-list">
              {group.items.map((item) => (
                <li key={`${item.name}-${item.when}`}>
                  <span>{item.name}</span>
                  <span className="when">{item.when}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
