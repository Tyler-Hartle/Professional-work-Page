:root {
  --bg: #0f172a;
  --card: #111827;
  --muted: #94a3b8;
  --text: #e5e7eb;
  --accent: #38bdf8;
  --accent-2: #f59e0b;
  --border: rgba(148, 163, 184, 0.22);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: linear-gradient(135deg, #0f172a 0%, #111827 48%, #1e293b 100%);
  color: var(--text);
  line-height: 1.6;
}

a {
  color: var(--text);
  text-decoration: none;
}

.hero {
  display: grid;
  grid-template-columns: 1.5fr 0.8fr;
  gap: 2rem;
  max-width: 1180px;
  margin: 0 auto;
  padding: 4rem 1.5rem 2rem;
  align-items: center;
}

.eyebrow {
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  font-size: 0.8rem;
  font-weight: 700;
}

h1 {
  font-size: clamp(2.7rem, 7vw, 5rem);
  line-height: 1;
  margin: 0.2rem 0;
}

h2 {
  font-size: clamp(1.4rem, 3vw, 2rem);
  margin-bottom: 1rem;
}

.hero h2 {
  color: #cbd5e1;
  font-weight: 500;
}

.intro {
  max-width: 780px;
  color: #cbd5e1;
  font-size: 1.08rem;
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1.5rem;
}

.hero-links a {
  border: 1px solid var(--border);
  padding: 0.75rem 1rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
}

.hero-card {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border);
  padding: 1.2rem;
  border-radius: 24px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.25);
}

.hero-card img {
  width: 100%;
  border-radius: 20px;
  display: block;
  margin-bottom: 1rem;
  object-fit: cover;
}

.hero-card p {
  color: var(--muted);
  margin-bottom: 0;
}

main {
  max-width: 1180px;
  margin: 0 auto;
  padding: 1rem 1.5rem 4rem;
}

section {
  margin: 2rem 0;
}

.snapshot,
.timeline-section,
.accordion-section,
.case-studies,
.skills {
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid var(--border);
  border-radius: 28px;
  padding: 1.5rem;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1rem;
}

.metrics article,
.case-grid article {
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 1.2rem;
}

.metrics span {
  color: var(--accent-2);
  display: block;
  font-size: 1.8rem;
  font-weight: 800;
}

.metrics p {
  color: #cbd5e1;
  margin-bottom: 0;
}

.timeline {
  position: relative;
  margin-left: 1rem;
  padding-left: 1.5rem;
  border-left: 2px solid var(--accent);
}

.timeline-item {
  margin: 1.5rem 0;
  position: relative;
}

.timeline-item::before {
  content: "";
  width: 14px;
  height: 14px;
  background: var(--accent);
  border-radius: 50%;
  position: absolute;
  left: -2rem;
  top: 0.3rem;
}

.timeline-item span {
  color: var(--accent-2);
  font-weight: 800;
}

.timeline-item h3 {
  margin: 0.2rem 0;
}

.timeline-item p {
  color: #cbd5e1;
}

details {
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 1rem 1.1rem;
  margin: 0.8rem 0;
}

summary {
  cursor: pointer;
  font-weight: 800;
  font-size: 1.05rem;
}

li {
  margin: 0.45rem 0;
  color: #d1d5db;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1rem;
}

.case-grid h3 {
  color: var(--accent);
}

.case-grid p,
.skills p {
  color: #cbd5e1;
}

footer {
  border-top: 1px solid var(--border);
  text-align: center;
  padding: 2rem 1rem;
  color: var(--muted);
}

@media (max-width: 850px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 2.5rem;
  }

  .metrics,
  .case-grid {
    grid-template-columns: 1fr;
  }

  .hero-card img {
    max-height: 420px;
    object-fit: cover;
  }
}
