import { useEffect, useMemo, useState } from 'react';

const formatCurrency = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

const formatDate = (date) => {
  if (!date) return 'Date not set';
  const parsedDate = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsedDate.getTime())
    ? date
    : parsedDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const statusClass = (status) => {
  const normalized = String(status || '').toLowerCase().replace(/\s+/g, '-');
  return ['scheduled', 'in-progress', 'completed', 'paid', 'pending'].includes(normalized)
    ? `status-${normalized}`
    : 'status-unknown';
};

const nextLessonStatus = {
  Scheduled: { label: 'Start lesson', status: 'In Progress' },
  'In Progress': { label: 'Complete lesson', status: 'Completed' },
  Completed: { label: 'Reschedule', status: 'Scheduled' },
};

function StatusPill({ status }) {
  return <span className={`status-pill ${statusClass(status)}`}>{status || 'Unknown'}</span>;
}

function ReceiptModal({ session, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="receipt-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="receipt-modal" role="dialog" aria-modal="true" aria-labelledby="receipt-title">
        <div className="receipt-toolbar no-print">
          <span>Fee receipt preview</span>
          <button type="button" className="receipt-close" onClick={onClose} aria-label="Close receipt">×</button>
        </div>
        <div className="receipt-paper">
          <header className="receipt-header">
            <div className="receipt-brand">
              <span className="receipt-brand-mark" aria-hidden="true">D</span>
              <div>
                <strong>DrivePro Academy</strong>
                <span>Driving School Management System</span>
              </div>
            </div>
            <div className="receipt-label">
              <span>PAYMENT RECEIPT</span>
              <strong>#{session.id}</strong>
            </div>
          </header>
          <div className="receipt-rule" />
          <div className="receipt-student">
            <div>
              <span className="receipt-caption">RECEIVED FROM</span>
              <h2 id="receipt-title">{session.student_name}</h2>
              <p>{session.student_phone}</p>
            </div>
            <div className="receipt-amount">
              <span>LESSON FEE</span>
              <strong>{formatCurrency(session.fee_amount)}</strong>
            </div>
          </div>
          <dl className="receipt-details">
            <div><dt>Instructor</dt><dd>{session.instructor_name || '—'}</dd></div>
            <div><dt>Lesson type</dt><dd>{session.lesson_type || '—'}</dd></div>
            <div><dt>Lesson date</dt><dd>{formatDate(session.schedule_date)}</dd></div>
            <div><dt>Time slot</dt><dd>{session.time_slot || '—'}</dd></div>
            <div>
              <dt>Payment status</dt>
              <dd><StatusPill status={session.payment_status} /></dd>
            </div>
            <div><dt>Lesson status</dt><dd><StatusPill status={session.lesson_status} /></dd></div>
          </dl>
          <footer className="receipt-footer">
            <span>Thank you for choosing DrivePro Academy.</span>
            <span>Receipt generated {new Date().toLocaleDateString('en-IN')}</span>
          </footer>
          <div className="receipt-actions no-print">
            <button type="button" className="secondary-button" onClick={onClose}>Close</button>
            <button type="button" className="primary-button" onClick={() => window.print()}>Print receipt</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ItemList({
  sessions = [],
  loading,
  search,
  onSearchChange,
  paymentFilter,
  onPaymentFilterChange,
  lessonFilter,
  onLessonFilterChange,
  onToggleLesson,
  onTogglePayment,
  onDelete,
  onNewBooking,
}) {
  const [actionError, setActionError] = useState('');
  const [workingId, setWorkingId] = useState(null);
  const [receiptSession, setReceiptSession] = useState(null);

  const filteredSessions = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('en-IN');
    return sessions.filter((session) => {
      const matchesSearch = !query || [
        session.student_name,
        session.student_phone,
        session.instructor_name,
        session.lesson_type,
      ].some((value) => String(value || '').toLocaleLowerCase('en-IN').includes(query));
      const matchesPayment = paymentFilter === 'All' || session.payment_status === paymentFilter;
      const matchesLesson = lessonFilter === 'All' || session.lesson_status === lessonFilter;
      return matchesSearch && matchesPayment && matchesLesson;
    });
  }, [sessions, search, paymentFilter, lessonFilter]);

  const performAction = async (id, action) => {
    setActionError('');
    setWorkingId(id);
    try {
      await action();
    } catch (error) {
      setActionError(error.message || 'The session could not be updated. Please try again.');
    } finally {
      setWorkingId(null);
    }
  };

  return (
    <div className="panel sessions-panel">
      <div className="panel-heading list-heading">
        <div>
          <span className="section-eyebrow">ACADEMY SCHEDULE</span>
          <h2>Driving sessions</h2>
          <p>Manage enrollments, lesson progress, and payments.</p>
        </div>
        <div className="list-heading-actions">
          <span className="session-count" aria-live="polite">
            {loading ? 'Loading…' : `${filteredSessions.length} ${filteredSessions.length === 1 ? 'session' : 'sessions'}`}
          </span>
          <button type="button" className="new-booking-button" onClick={onNewBooking}>
            <span aria-hidden="true">＋</span> New Booking
          </button>
        </div>
      </div>

      <div className="toolbar" role="search">
        <label className="toolbar-control toolbar-search">
          <span className="search-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="search"
            aria-label="Search students, phone, instructors, or lesson type"
            placeholder="Search students, instructors, phone…"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </label>
        <label className="toolbar-control toolbar-filter">
          <span className="sr-only">Filter by payment status</span>
          <select value={paymentFilter} onChange={(event) => onPaymentFilterChange(event.target.value)} aria-label="Filter by payment status">
            <option>All</option>
            <option>Paid</option>
            <option>Pending</option>
          </select>
        </label>
        <label className="toolbar-control toolbar-filter">
          <span className="sr-only">Filter by lesson status</span>
          <select value={lessonFilter} onChange={(event) => onLessonFilterChange(event.target.value)} aria-label="Filter by lesson status">
            <option>All</option>
            <option>Scheduled</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </label>
      </div>

      {actionError && <div className="form-error action-error" role="alert">{actionError}</div>}

      {loading ? (
        <div className="loading-state" role="status">Loading driving sessions…</div>
      ) : (
        <div className="table-scroll">
          <table className="sessions-table">
            <thead>
              <tr>
                <th scope="col">Student</th>
                <th scope="col">Instructor &amp; lesson</th>
                <th scope="col">Schedule</th>
                <th scope="col">Lesson status</th>
                <th scope="col">Payment</th>
                <th scope="col">Fee</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSessions.length === 0 ? (
                <tr>
                  <td className="empty-state" colSpan="7">
                    {sessions.length === 0 ? 'No sessions yet. Add a lesson to get started.' : 'No matches. Try a different search or filter.'}
                  </td>
                </tr>
              ) : filteredSessions.map((session) => {
                const nextStatus = nextLessonStatus[session.lesson_status] || nextLessonStatus.Scheduled;
                const isWorking = workingId === session.id;
                return (
                  <tr key={session.id}>
                    <td>
                      <span className="student-name">{session.student_name}</span>
                      <span className="student-detail">{session.student_phone}</span>
                    </td>
                    <td>
                      <span className="student-name">{session.instructor_name}</span>
                      <span className="student-detail">{session.lesson_type}</span>
                    </td>
                    <td>
                      <span>{formatDate(session.schedule_date)}</span>
                      <span className="student-detail">{session.time_slot}</span>
                    </td>
                    <td><StatusPill status={session.lesson_status} /></td>
                    <td><StatusPill status={session.payment_status} /></td>
                    <td className="fee-cell">{formatCurrency(session.fee_amount)}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="secondary-button icon-button"
                          type="button"
                          disabled={isWorking}
                          onClick={() => performAction(session.id, () => onToggleLesson(session))}
                          aria-label={`${nextStatus.label} for ${session.student_name}`}
                        >
                          {nextStatus.label}
                        </button>
                        <button
                          className="secondary-button icon-button"
                          type="button"
                          disabled={isWorking}
                          onClick={() => performAction(session.id, () => onTogglePayment(session))}
                          aria-label={`${session.payment_status === 'Paid' ? 'Unpay' : 'Mark paid'} for ${session.student_name}`}
                        >
                          {session.payment_status === 'Paid' ? 'Unpay' : 'Mark Paid'}
                        </button>
                        <button
                          className="receipt-button icon-button"
                          type="button"
                          onClick={() => setReceiptSession(session)}
                          aria-label={`View receipt for ${session.student_name}`}
                        >
                          Receipt
                        </button>
                        <button
                          className="danger-button icon-button"
                          type="button"
                          disabled={isWorking}
                          onClick={() => {
                            if (window.confirm(`Delete the enrollment for ${session.student_name}?`)) {
                              performAction(session.id, () => onDelete(session.id));
                            }
                          }}
                          aria-label={`Delete session for ${session.student_name}`}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {receiptSession && <ReceiptModal session={receiptSession} onClose={() => setReceiptSession(null)} />}
    </div>
  );
}
