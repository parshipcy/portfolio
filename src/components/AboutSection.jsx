import { CONFIG } from '../data/content';

export function AboutSection() {
  return (
    <section id="about" className="sec band" aria-label="About">
      <p className="about-copy rv">{CONFIG.about}</p>
    </section>
  );
}
