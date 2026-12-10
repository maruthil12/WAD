import { useMemo, useState } from 'react'
import {
  Check,
  CheckCheck,
  Clock3,
  CreditCard,
  Search,
  Trash2,
  UserRound,
} from 'lucide-react'

const styles = `
  .ds-list {
    --list-ink: #172033;
    --list-muted: #718096;
    --list-border: #e7ebf2;
    width: 100%;
    box-sizing: border-box;
    padding: clamp(18px, 3vw, 28px);
    color: var(--list-ink);
    background: #fff;
    border: 1px solid var(--list-border);
    border-radius: 18px;
    box-shadow: 0 12px 34px rgba(20, 33, 61, .07);
    font: 14px/1.45 Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    text-align: left;
  }
  .ds-list *, .ds-list *::before, .ds-list *::after { box-sizing: border-box; }
  .ds-list__header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 20px; }
  .ds-list__title { margin: 0 0 5px; color: var(--list-ink); font-size: 21px; font-weight: 700; letter-spacing: -.4px; }
  .ds-list__subtitle { margin: 0; color: var(--list-muted); font-size: 13px; }
  .ds-list__count { flex: 0 0 auto; padding: 5px 10px; border: 1px solid var(--list-border); border-radius: 99px; color: #5b6680; background: #f8f9fc; font-size: 12px; font-weight: 650; }
  .ds-list__filters { display: grid; grid-template-columns: minmax(220px, 1.5fr) repeat(2, minmax(160px, 1fr)); gap: 10px; margin-bottom: 16px; }
  .ds-list__search { position: relative; }
  .ds-list__search-icon { position: absolute; top: 50%; left: 12px; width: 16px; height: 16px; color: #8994a8; transform: translateY(-50%); pointer-events: none; }
  .ds-list__filter-control {
    display: block;
    width: 100%;
    min-height: 41px;
    padding: 9px 11px;
    border: 1px solid var(--list-border);
    border-radius: 9px;
    outline: none;
    color: #39445b;
    background: #fff;
    font: inherit;
    font-size: 12px;
    transition: border-color .16s ease, box-shadow .16s ease;
  }
  .ds-list__filter-control:focus { border-color: #3156d3; box-shadow: 0 0 0 3px rgba(49, 86, 211, .1); }
  .ds-list__filter-control--search { padding-left: 36px; }
  .ds-list__table-wrap { overflow-x: auto; border: 1px solid var(--list-border); border-radius: 12px; }
  .ds-list__table { width: 100%; border-collapse: collapse; text-align: left; }
  .ds-list__table th { padding: 11px 13px; color: #7a8497; background: #f8f9fc; font-size: 10px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap; }
  .ds-list__table td { padding: 14px 13px; border-top: 1px solid #edf0f5; color: #39445b; font-size: 12px; vertical-align: middle; }
  .ds-list__table tbody tr:first-child td { border-top: 0; }
  .ds-list__student { color: var(--list-ink); font-weight: 650; }
  .ds-list__subtext { display: block; margin-top: 3px; color: var(--list-muted); font-size: 11px; }
  .ds-list__lesson { display: inline-flex; align-items: center; padding: 4px 8px; border: 1px solid #dfe7ff; border-radius: 99px; color: #3453b5; background: #f1f4ff; font-size: 11px; font-weight: 600; white-space: nowrap; }
  .ds-list__pills { display: flex; flex-wrap: wrap; gap: 5px; }
  .ds-list__pill { display: inline-flex; align-items: center; gap: 4px; padding: 4px 7px; border-radius: 99px; font-size: 10px; font-weight: 650; white-space: nowrap; }
  .ds-list__pill-icon { width: 12px; height: 12px; }
  .ds-list__pill--pending { color: #94620a; background: #fff5d9; }
  .ds-list__pill--paid { color: #18764d; background: #e8f7ef; }
  .ds-list__pill--scheduled { color: #4657ad; background: #edf0ff; }
  .ds-list__pill--completed { color: #18764d; background: #e8f7ef; }
  .ds-list__actions { display: flex; align-items: center; gap: 6px; min-width: 208px; }
  .ds-list__action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 31px;
    padding: 0 8px;
    border: 1px solid var(--list-border);
    border-radius: 7px;
    color: #4a556a;
    background: #fff;
    font: inherit;
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
    transition: background .14s ease, border-color .14s ease, color .14s ease;
  }
  .ds-list__action:hover { border-color: #c7d0df; background: #f8f9fc; }
  .ds-list__action:focus-visible { outline: 3px solid rgba(49, 86, 211, .18); outline-offset: 1px; }
  .ds-list__action:disabled { opacity: .55; cursor: default; }
  .ds-list__action-icon { width: 13px; height: 13px; }
  .ds-list__action--delete { color: #bd3b3b; }
  .ds-list__action--delete:hover { border-color: #f2caca; background: #fff4f4; }
  .ds-list__cards { display: none; }
  .ds-list__empty { padding: 38px 16px; border: 1px dashed #dfe4ed; border-radius: 12px; color: var(--list-muted); text-align: center; }
  .ds-list__empty-icon { width: 24px; height: 24px; margin: 0 auto 9px; color: #9aa4b6; }
  .ds-list__empty-title { margin: 0 0 4px; color: #39445b; font-size: 13px; font-weight: 650; }
  .ds-list__empty-copy { margin: 0; font-size: 12px; }
  @media (max-width: 850px) {
    .ds-list__table th, .ds-list__table td { padding-right: 10px; padding-left: 10px; }
  }
  @media (max-width: 700px) {
    .ds-list__filters { grid-template-columns: 1fr 1fr; }
    .ds-list__search { grid-column: 1 / -1; }
    .ds-list__table-wrap { display: none; }
    .ds-list__cards { display: grid; gap: 10px; }
    .ds-list__card { padding: 15px; border: 1px solid var(--list-border); border-radius: 12px; }
    .ds-list__card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
    .ds-list__card-student { color: var(--list-ink); font-size: 14px; font-weight: 700; }
    .ds-list__card-instructor { display: flex; align-items: center; gap: 5px; margin-top: 4px; color: var(--list-muted); font-size: 11px; }
    .ds-list__card-instructor-icon { width: 13px; height: 13px; }
    .ds-list__card-detail { display: flex; flex-wrap: wrap; align-items: center; gap: 7px 12px; margin-top: 13px; color: #566176; font-size: 11px; }
    .ds-list__card-date { display: inline-flex; align-items: center; gap: 5px; }
    .ds-list__card-date-icon { width: 13px; height: 13px; color: #8a94a7; }
    .ds-list__card-fee { color: var(--list-ink); font-size: 12px; font-weight: 700; }
    .ds-list__card-status { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 11px; }
    .ds-list__card-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 13px; padding-top: 11px; border-top: 1px solid #edf0f5; }
    .ds-list__card-actions .ds-list__action { min-height: 34px; font-size: 11px; }
  }
  @media (max-width: 420px) {
    .ds-list__header { flex-direction: column; }
    .ds-list__filters { grid-template-columns: 1fr; }
    .ds-list__search { grid-column: auto; }
  }
`

function formatDate(date) {
  if (!date) return 'Date not set'
  const parsedDate = new Date(`${date}T00:00:00`)
  if (Number.isNaN(parsedDate.getTime())) return date
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsedDate)
}

function formatFee(amount) {
  const value = Number(amount)
  if (!Number.isFinite(value)) return '₹—'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function ItemList({
  sessions = [],
  onToggleLessonStatus = () => {},
  onTogglePaymentStatus = () => {},
  onDeleteSession = () => {},
}) {
  const [search, setSearch] = useState('')
  const [lessonFilter, setLessonFilter] = useState('All')
  const [paymentFilter, setPaymentFilter] = useState('All')

  const filteredSessions = useMemo(() => {
    const query = search.trim().toLowerCase()
    return sessions.filter((session) => {
      const matchesSearch = !query
        || (session.student_name || '').toLowerCase().includes(query)
        || (session.instructor_name || '').toLowerCase().includes(query)
      const matchesLesson = lessonFilter === 'All' || session.lesson_status === lessonFilter
      const matchesPayment = paymentFilter === 'All' || session.payment_status === paymentFilter
      return matchesSearch && matchesLesson && matchesPayment
    })
  }, [sessions, search, lessonFilter, paymentFilter])

  function renderStatusPills(session) {
    const isPaid = session.payment_status === 'Paid'
    const isCompleted = session.lesson_status === 'Completed'

    return (
      <div className="ds-list__pills">
        <span className={`ds-list__pill ${isPaid ? 'ds-list__pill--paid' : 'ds-list__pill--pending'}`}>
          {isPaid
            ? <CheckCheck className="ds-list__pill-icon" aria-hidden="true" />
            : <Clock3 className="ds-list__pill-icon" aria-hidden="true" />}
          {session.payment_status || 'Pending'}
        </span>
        <span className={`ds-list__pill ${isCompleted ? 'ds-list__pill--completed' : 'ds-list__pill--scheduled'}`}>
          {isCompleted ? 'Completed' : (session.lesson_status || 'Scheduled')}
        </span>
      </div>
    )
  }

  function renderActions(session) {
    const isCompleted = session.lesson_status === 'Completed'
    const isPaid = session.payment_status === 'Paid'

    return (
      <>
        <button
          type="button"
          className="ds-list__action"
          onClick={() => onToggleLessonStatus(session.id)}
          disabled={isCompleted}
          aria-label={isCompleted ? 'Lesson completed' : `Mark lesson for ${session.student_name || 'student'} completed`}
        >
          <Check className="ds-list__action-icon" aria-hidden="true" />
          {isCompleted ? 'Completed' : 'Mark Completed'}
        </button>
        <button
          type="button"
          className="ds-list__action"
          onClick={() => onTogglePaymentStatus(session.id)}
          disabled={isPaid}
          aria-label={isPaid ? 'Payment paid' : `Mark payment for ${session.student_name || 'student'} paid`}
        >
          <CreditCard className="ds-list__action-icon" aria-hidden="true" />
          {isPaid ? 'Paid' : 'Mark Paid'}
        </button>
        <button
          type="button"
          className="ds-list__action ds-list__action--delete"
          onClick={() => onDeleteSession(session.id)}
          aria-label={`Delete session for ${session.student_name || 'student'}`}
        >
          <Trash2 className="ds-list__action-icon" aria-hidden="true" />
          Delete
        </button>
      </>
    )
  }

  return (
    <section className="ds-list" aria-labelledby="item-list-heading">
      <style>{styles}</style>
      <div className="ds-list__header">
        <div>
          <h2 className="ds-list__title" id="item-list-heading">Driving sessions</h2>
          <p className="ds-list__subtitle">Search and manage scheduled student lessons.</p>
        </div>
        <span className="ds-list__count" aria-live="polite">
          {filteredSessions.length} {filteredSessions.length === 1 ? 'session' : 'sessions'}
        </span>
      </div>

      <div className="ds-list__filters">
        <div className="ds-list__search">
          <Search className="ds-list__search-icon" aria-hidden="true" />
          <input
            type="search"
            className="ds-list__filter-control ds-list__filter-control--search"
            placeholder="Search student or instructor"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search by student or instructor name"
          />
        </div>
        <select
          className="ds-list__filter-control"
          value={lessonFilter}
          onChange={(event) => setLessonFilter(event.target.value)}
          aria-label="Filter by lesson status"
        >
          <option value="All">All lesson statuses</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
        </select>
        <select
          className="ds-list__filter-control"
          value={paymentFilter}
          onChange={(event) => setPaymentFilter(event.target.value)}
          aria-label="Filter by payment status"
        >
          <option value="All">All payment statuses</option>
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
        </select>
      </div>

      {filteredSessions.length === 0 ? (
        <div className="ds-list__empty">
          <Search className="ds-list__empty-icon" aria-hidden="true" />
          <p className="ds-list__empty-title">{sessions.length ? 'No matching sessions' : 'No sessions yet'}</p>
          <p className="ds-list__empty-copy">
            {sessions.length
              ? 'Try adjusting your search or filters.'
              : 'Scheduled driving lessons will appear here.'}
          </p>
        </div>
      ) : (
        <>
          <div className="ds-list__table-wrap">
            <table className="ds-list__table">
              <thead>
                <tr>
                  <th scope="col">Student</th>
                  <th scope="col">Instructor</th>
                  <th scope="col">Lesson</th>
                  <th scope="col">Schedule</th>
                  <th scope="col">Fee &amp; status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSessions.map((session) => (
                  <tr key={session.id}>
                    <td>
                      <span className="ds-list__student">{session.student_name || 'Unnamed student'}</span>
                      <span className="ds-list__subtext">{session.student_phone || 'No phone provided'}</span>
                    </td>
                    <td>{session.instructor_name || '—'}</td>
                    <td><span className="ds-list__lesson">{session.lesson_type || 'Lesson'}</span></td>
                    <td>
                      {formatDate(session.schedule_date)}
                      <span className="ds-list__subtext">{session.time_slot || 'Time not set'}</span>
                    </td>
                    <td>
                      <span className="ds-list__student">{formatFee(session.fee_amount)}</span>
                      <span className="ds-list__subtext">{renderStatusPills(session)}</span>
                    </td>
                    <td><div className="ds-list__actions">{renderActions(session)}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="ds-list__cards">
            {filteredSessions.map((session) => (
              <article className="ds-list__card" key={session.id}>
                <div className="ds-list__card-head">
                  <div>
                    <div className="ds-list__card-student">{session.student_name || 'Unnamed student'}</div>
                    <div className="ds-list__card-instructor">
                      <UserRound className="ds-list__card-instructor-icon" aria-hidden="true" />
                      {session.instructor_name || 'Instructor not set'}
                    </div>
                  </div>
                  <span className="ds-list__lesson">{session.lesson_type || 'Lesson'}</span>
                </div>
                <div className="ds-list__card-detail">
                  <span className="ds-list__card-date">
                    <Clock3 className="ds-list__card-date-icon" aria-hidden="true" />
                    {formatDate(session.schedule_date)} · {session.time_slot || 'Time not set'}
                  </span>
                  <span className="ds-list__card-fee">{formatFee(session.fee_amount)}</span>
                </div>
                <div className="ds-list__card-status">{renderStatusPills(session)}</div>
                <div className="ds-list__card-actions">{renderActions(session)}</div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default ItemList
