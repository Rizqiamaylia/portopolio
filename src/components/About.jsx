import { education, profile, stats } from '../data/portfolio.js';
import { SectionHeader } from './SectionHeader.jsx';

export function About() {
  return (
    <section id="about" className="wrap reveal">
      <SectionHeader eyebrow="Tentang Saya" title="Latar Belakang" />
      <div className="about-grid">
        <div>
          <p>{profile.about}</p>
          <div className="stat-row">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-side">
          <div className="identity-card">
            <div>
              <div className="eyebrow identity-eyebrow">Profil</div>
              <h3>Data & business analysis ready</h3>
              <p>Siap mengolah data, membuat laporan, dan membantu tim membaca peluang perbaikan.</p>
            </div>
            <img
              src="/images/rizqi-profile-cutout.png"
              alt="Foto profil Rizqi Anugrah Putri Amaylia"
            />
          </div>

          <div className="edu-card">
            <div className="eyebrow edu-eyebrow">Pendidikan</div>
            <h4>{education.school}</h4>
            <div className="meta">{education.meta}</div>
            <div className="courses">
              {education.courses.map((course) => (
                <span key={course}>{course}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
