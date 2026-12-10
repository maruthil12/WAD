const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'courses', label: 'Courses & Fees' },
  { id: 'about', label: 'About & Instructors' },
  { id: 'dashboard', label: 'Live Dashboard' },
];

const metrics = [
  { key: 'totalBookings', label: 'Total Enrollments', icon: '↗', tone: 'blue' },
  { key: 'completedCount', label: 'Completed Lessons', icon: '✓', tone: 'violet' },
  { key: 'totalRevenue', label: 'Revenue Collected', icon: '₹', tone: 'green', currency: true },
  { key: 'pendingAmount', label: 'Pending Dues', icon: '◷', tone: 'amber', currency: true },
];

export default function Navbar({
  activePage,
  onNavigate,
  onBookLesson,
  totalBookings = 0,
  completedCount = 0,
  totalRevenue = 0,
  pendingAmount = 0,
  apiOnline = false,
}) {
  const values = { totalBookings, completedCount, totalRevenue, pendingAmount };

  return (
    <>
      <nav className="site-navbar" aria-label="Main navigation">
        <div className="site-navbar-inner">
          <button className="brand-lockup" type="button" onClick={() => onNavigate('home')} aria-label="DrivePro Academy home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M5 19.5 7.7 12a3 3 0 0 1 2.8-2h11a3 3 0 0 1 2.8 2l2.7 7.5v5h-3v-2H8v2H5v-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M8 18h16l-2-5H10l-2 5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="10" cy="20" r="1.5" fill="currentColor" />
                <circle cx="22" cy="20" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="brand-wordmark">DrivePro <strong>Academy</strong></span>
          </button>

          <div className="site-nav-links">
            {navigationItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`site-nav-link ${activePage === item.id ? 'is-active' : ''}`}
                aria-current={activePage === item.id ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <span className={`api-badge ${apiOnline ? 'api-badge-online' : 'api-badge-offline'}`} aria-live="polite">
              <span className="api-badge-dot" />
              {apiOnline ? 'Live' : 'Offline'}
            </span>
            <button type="button" className="nav-book-button" onClick={onBookLesson}>Book a Lesson</button>
          </div>
        </div>
      </nav>

      {activePage === 'dashboard' && (
        <section className="dashboard-kpi-band" aria-label="Live academy summary">
          <div className="metrics-grid">
            {metrics.map((metric) => {
              const value = values[metric.key];
              const displayValue = metric.currency
                ? `₹${Number(value || 0).toLocaleString('en-IN')}`
                : Number(value || 0).toLocaleString('en-IN');

              return (
                <article className={`metric-card metric-${metric.tone}`} key={metric.key}>
                  <div className="metric-icon" aria-hidden="true">{metric.icon}</div>
                  <div className="metric-copy">
                    <p>{metric.label}</p>
                    <strong>{displayValue}</strong>
                  </div>
                  <span className="metric-spark" aria-hidden="true">↗</span>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
