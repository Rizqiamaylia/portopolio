import { profile } from '../data/portfolio.js';

export function Footer() {
  return (
    <footer>
      © 2026 {profile.name} · {profile.location}
    </footer>
  );
}
