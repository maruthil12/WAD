import { useState } from 'react';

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

function StatusPill({ status }) {
  return <span className={`status-pill ${statusClass(status)}`}>{status || 'Unknown'}</span>;
}

export default function ItemList({
  sessions,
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
}) {
  const [actionError, setActionError] = useState('');

  const performAction = async (action) => {
    setActionError('');
    try {
      await action();
    } catch (error) {
      setActionError(error.message || 'The session could not be updated. Please try again.');
    }
  };

  return (
    <div className="panel">
      <div className="panel-heading">
        <h2>Driving sessions</h2>
        <p>Manage enrollments, lesson progress, and payments.</p>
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
            aria-label="Search students or instructors"
            placeholder="Search students or instructors"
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
              {sessions.length === 0 ? (
                <tr>
                  <td className="empty-state" colSpan="7">No sessions found. Add an enrollment or adjust your filters.</td>
                </tr>
              ) : sessions.map((session) => (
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
                  <td>{formatCurrency(session.fee_amount)}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="secondary-button icon-button"
                        type="button"
                        onClick={() => performAction(() => onToggleLesson(session))}
                        aria-label={`${session.lesson_status === 'Completed' ? 'Reopen' : 'Complete'} lesson for ${session.student_name}`}
                      >
                        {session.lesson_status === 'Completed' ? 'Reopen' : 'Complete'}
                      </button>
                      <button
                        className="secondary-button icon-button"
                        type="button"
                        onClick={() => performAction(() => onTogglePayment(session))}
                        aria-label={`Mark payment ${session.payment_status === 'Paid' ? 'pending' : 'paid'} for ${session.student_name}`}
                      >
                        {session.payment_status === 'Paid' ? 'Unpay' : 'Mark paid'}
                      </button>
                      <button
                        className="danger-button icon-button"
                        type="button"
                        onClick={() => performAction(() => onDelete(session.id))}
                        aria-label={`Delete session for ${session.student_name}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
