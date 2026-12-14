const modules = [
  { number: "01", name: "Food Cost", detail: "Recipe costing and margin control", status: "Planned" },
  { number: "02", name: "Inventory", detail: "Stock levels, movements and counts", status: "Planned" },
  { number: "03", name: "Sales & P&L", detail: "Revenue and operating performance", status: "Planned" },
  { number: "04", name: "Operations Audit", detail: "Daily standards and corrective actions", status: "Planned" },
  { number: "05", name: "Team", detail: "Roles, schedules and training", status: "Planned" },
  { number: "06", name: "Housekeeping", detail: "Room inspections and cleaning tasks", status: "Planned" }
];

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand-mark">H</div>
        <div className="brand-copy">
          <strong>HOSPITALITY OS</strong>
          <span>OPERATIONS PLATFORM</span>
        </div>
        <div className="side-label">WORKSPACE</div>
        <a className="nav-link active" href="#overview">Overview</a>
        <a className="nav-link" href="#modules">Management modules</a>
        <a className="nav-link" href="#roadmap">Roadmap</a>
        <div className="sidebar-footer">
          <span className="status-dot" /> Open-source project
          <small>Version 0.1.0 · Preview</small>
        </div>
      </aside>

      <section className="content" id="overview">
        <header className="topbar">
          <div>
            <div className="eyebrow">HOSPITALITY CONSULTING & MANAGEMENT GROUP</div>
            <h1>Operations overview</h1>
          </div>
          <div className="preview-pill">DEMO WORKSPACE</div>
        </header>

        <section className="welcome">
          <div>
            <div className="eyebrow light">ONE PLATFORM · MULTIPLE OPERATIONS</div>
            <h2>Run hospitality<br />with clarity.</h2>
            <p>A central workspace for restaurant, hotel, cafe, lounge and catering operations.</p>
          </div>
          <div className="welcome-symbol">H<span>OS</span></div>
        </section>

        <section className="stats" aria-label="Workspace summary">
          <article className="stat-card">
            <span className="stat-label">ACTIVE LOCATIONS</span>
            <strong>—</strong>
            <small>Connect a business to begin</small>
          </article>
          <article className="stat-card">
            <span className="stat-label">MONTHLY REVENUE</span>
            <strong>—</strong>
            <small>No financial data connected</small>
          </article>
          <article className="stat-card">
            <span className="stat-label">OPEN TASKS</span>
            <strong>—</strong>
            <small>Task management is planned</small>
          </article>
        </section>

        <section className="section-heading" id="modules">
          <div>
            <div className="eyebrow">THE WORKSPACE</div>
            <h2>Management modules</h2>
          </div>
          <span className="muted">Development roadmap</span>
        </section>

        <section className="module-grid">
          {modules.map((module) => (
            <article className="module-card" key={module.number}>
              <div className="module-top"><span>{module.number}</span><span className="module-status">{module.status}</span></div>
              <h3>{module.name}</h3>
              <p>{module.detail}</p>
            </article>
          ))}
        </section>

        <section className="roadmap" id="roadmap">
          <div>
            <div className="eyebrow">NEXT DEVELOPMENT STEP</div>
            <h2>Build the first working tool</h2>
            <p>We will start with a recipe and food-cost calculator, then connect data storage, user accounts and the mobile application.</p>
          </div>
          <span className="roadmap-number">01 / 06</span>
        </section>

        <footer>Hospitality OS · Open source · Demo interface — no live business data connected.</footer>
      </section>
    </main>
  );
}
