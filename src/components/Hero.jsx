import { profile } from '../data/portfolio.js';

export function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-top">
        <div className="pill">
          <span className="dot" /> Terbuka untuk peluang Data & Business Analyst
        </div>
        <div className="social-rail social-rail-top">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>

      <h1 className="hero-name">
        <span className="out">RIZQI</span> ANUGRAH
        <br />
        <span className="out">PUTRI</span> AMAYLIA
      </h1>

      <div className="hero-body">
        <div className="role-block">
          <div className="role">{profile.role}</div>
          <p>{profile.summary}</p>
          <div className="hero-ctas">
            <a href="#projects" className="btn">
              Lihat Proyek
            </a>
            <a href={profile.cvUrl} className="btn ghost" target="_blank" rel="noopener noreferrer">
              Download CV
            </a>
            <a href="#contact" className="btn ghost">
              Hubungi Saya
            </a>
          </div>
        </div>

        <div className="sentiment-card">
          <div className="cap">Cuplikan Skripsi - Sentiment Analysis Hotel Reviews</div>
          <svg className="chartline" viewBox="0 0 300 74" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34C97A" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#34C97A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              className="area"
              d="M0,58 L20,50 L45,54 L70,32 L95,40 L120,22 L145,30 L170,14 L195,24 L220,10 L245,18 L270,8 L300,16 L300,74 L0,74 Z"
            />
            <path
              className="line"
              d="M0,58 L20,50 L45,54 L70,32 L95,40 L120,22 L145,30 L170,14 L195,24 L220,10 L245,18 L270,8 L300,16"
            />
          </svg>
          <div className="sent-tags">
            <span className="sent-tag pos">
              Positif <b>68%</b>
            </span>
            <span className="sent-tag neg">
              Negatif <b>19%</b>
            </span>
            <span className="sent-tag">
              Netral <b>13%</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
