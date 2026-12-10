const metrics = [
  { key: 'totalBookings', label: 'Total Enrollments', icon: '↗', tone: 'blue' },
  { key: 'completedCount', label: 'Completed Lessons', icon: '✓', tone: 'violet' },
  { key: 'totalRevenue', label: 'Revenue Collected', icon: '₹', tone: 'green', currency: true },
  { key: 'pendingAmount', label: 'Pending Dues', icon: '◷', tone: 'amber', currency: true },
];

export default function Navbar({
  totalBookings = 0,
  completedCount = 0,
  totalRevenue = 0,
  pendingAmount = 0,
}) {
  const values = { totalBookings, completedCount, totalRevenue, pendingAmount };

  return (
    <header className="portal-header">
      <div className="header-inner">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 19.5 7.7 12a3 3 0 0 1 2.8-2h11a3 3 0 0 1 2.8 2l2.7 7.5v5h-3v-2H8v2H5v-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M8 18h16l-2-5H10l-2 5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="10" cy="20" r="1.5" fill="currentColor" />
              <circle cx="22" cy="20" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div className="brand-copy">
            <div className="brand-title-row">
              <h1>DrivePro Academy</h1>
              <span className="live-pill"><span />Live Portal</span>
            </div>
            <p>Driving School Management System — Students, Instructors, Schedules &amp; Fees</p>
          </div>
        </div>
        <div className="header-tagline">
          <span className="header-dot" />
          Academy dashboard
        </div>
      </div>

      <div className="metrics-grid" aria-label="Academy summary">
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
    </header>
  );
}
