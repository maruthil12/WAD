import { useState } from 'react'
import { CalendarDays, Check, Clock3, IndianRupee, UserRound } from 'lucide-react'

const LESSON_TYPES = [
  'LMV Car',
  'Two-Wheeler',
  'Highway Practice',
  'RTO Mock Test',
]

const TIME_SLOTS = [
  '07:00 AM',
  '09:00 AM',
  '11:00 AM',
  '01:00 PM',
  '03:00 PM',
  '05:00 PM',
  '07:00 PM',
]

const DEFAULT_INSTRUCTORS = ['Instructor A', 'Instructor B', 'Instructor C']
const INITIAL_VALUES = {
  student_name: '',
  student_phone: '',
  instructor_name: '',
  lesson_type: '',
  schedule_date: '',
  time_slot: '',
  fee_amount: '1500',
  payment_status: 'Pending',
}

const styles = `
  .ds-form {
    --form-ink: #172033;
    --form-muted: #718096;
    --form-border: #e4e9f1;
    --form-primary: #3156d3;
    width: 100%;
    box-sizing: border-box;
    padding: clamp(20px, 4vw, 32px);
    color: var(--form-ink);
    background: #fff;
    border: 1px solid var(--form-border);
    border-radius: 18px;
    box-shadow: 0 12px 34px rgba(20, 33, 61, .07);
    font: 14px/1.45 Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    text-align: left;
  }
  .ds-form *, .ds-form *::before, .ds-form *::after { box-sizing: border-box; }
  .ds-form__heading { margin: 0 0 6px; color: var(--form-ink); font-size: 21px; font-weight: 700; letter-spacing: -.4px; }
  .ds-form__intro { margin: 0 0 25px; color: var(--form-muted); font-size: 13px; }
  .ds-form__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 16px; }
  .ds-form__field { min-width: 0; }
  .ds-form__field--wide { grid-column: 1 / -1; }
  .ds-form__label { display: block; margin: 0 0 7px; color: #39445b; font-size: 12px; font-weight: 650; }
  .ds-form__control-wrap { position: relative; }
  .ds-form__control-icon {
    position: absolute;
    top: 50%;
    left: 13px;
    width: 16px;
    height: 16px;
    color: #8994a8;
    pointer-events: none;
    transform: translateY(-50%);
  }
  .ds-form__control {
    display: block;
    width: 100%;
    min-height: 44px;
    padding: 10px 12px;
    border: 1px solid var(--form-border);
    border-radius: 9px;
    outline: none;
    color: var(--form-ink);
    background: #fff;
    font: inherit;
    transition: border-color .16s ease, box-shadow .16s ease;
  }
  .ds-form__control--icon { padding-left: 39px; }
  .ds-form__control::placeholder { color: #a2aabb; }
  .ds-form__control:focus { border-color: var(--form-primary); box-shadow: 0 0 0 3px rgba(49, 86, 211, .12); }
  .ds-form__control[aria-invalid="true"] { border-color: #d64545; }
  .ds-form__error { margin: 5px 0 0; color: #c53737; font-size: 11px; }
  .ds-form__submit-row { display: flex; justify-content: flex-end; margin-top: 24px; }
  .ds-form__submit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 18px;
    border: 0;
    border-radius: 9px;
    color: #fff;
    background: var(--form-primary);
    font: inherit;
    font-weight: 650;
    cursor: pointer;
    transition: background .16s ease, transform .16s ease;
  }
  .ds-form__submit:hover:not(:disabled) { background: #2547b7; transform: translateY(-1px); }
  .ds-form__submit:focus-visible { outline: 3px solid rgba(49, 86, 211, .25); outline-offset: 2px; }
  .ds-form__submit:disabled { opacity: .65; cursor: wait; }
  .ds-form__submit-icon { width: 16px; height: 16px; }
  .ds-form__alert { margin: 18px 0 0; padding: 10px 12px; border-radius: 8px; color: #a52c2c; background: #fff0f0; font-size: 12px; }
  @media (max-width: 560px) {
    .ds-form__grid { grid-template-columns: 1fr; gap: 15px; }
    .ds-form__field--wide { grid-column: auto; }
    .ds-form__submit-row, .ds-form__submit { width: 100%; }
  }
`

function validate(values) {
  const errors = {}
  const phone = values.student_phone.trim().replace(/[()\s-]/g, '')

  if (!values.student_name.trim()) errors.student_name = 'Enter the student name.'
  if (!/^(?:\+?91)?[6-9]\d{9}$/.test(phone)) {
    errors.student_phone = 'Enter a valid 10-digit Indian phone number.'
  }
  if (!values.instructor_name) errors.instructor_name = 'Choose an instructor.'
  if (!LESSON_TYPES.includes(values.lesson_type)) errors.lesson_type = 'Choose a lesson type.'
  if (!values.schedule_date) errors.schedule_date = 'Choose a lesson date.'
  if (!TIME_SLOTS.includes(values.time_slot)) errors.time_slot = 'Choose a time slot.'
  if (!Number.isFinite(Number(values.fee_amount)) || Number(values.fee_amount) <= 0) {
    errors.fee_amount = 'Enter a fee greater than ₹0.'
  }
  if (!['Pending', 'Paid'].includes(values.payment_status)) {
    errors.payment_status = 'Choose a payment status.'
  }

  return errors
}

function ItemForm({ onCreateSession = () => {}, instructors = DEFAULT_INSTRUCTORS }) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    setSubmitError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await onCreateSession({
        student_name: values.student_name.trim(),
        student_phone: values.student_phone.trim(),
        instructor_name: values.instructor_name,
        lesson_type: values.lesson_type,
        schedule_date: values.schedule_date,
        time_slot: values.time_slot,
        fee_amount: Number(values.fee_amount),
        payment_status: values.payment_status,
        lesson_status: 'Scheduled',
      })
      setValues({ ...INITIAL_VALUES })
      setErrors({})
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'The session could not be created.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function fieldError(name) {
    return errors[name] ? <p className="ds-form__error" id={`item-form-${name}-error`}>{errors[name]}</p> : null
  }

  function controlProps(name) {
    return {
      id: `item-form-${name}`,
      name,
      value: values[name],
      onChange: updateField,
      className: 'ds-form__control',
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `item-form-${name}-error` : undefined,
    }
  }

  return (
    <section className="ds-form" aria-labelledby="item-form-heading">
      <style>{styles}</style>
      <h2 className="ds-form__heading" id="item-form-heading">Schedule a driving lesson</h2>
      <p className="ds-form__intro">Add student details and choose a lesson slot.</p>
      <form noValidate onSubmit={handleSubmit}>
        <div className="ds-form__grid">
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-student_name">Student name</label>
            <input {...controlProps('student_name')} autoComplete="name" placeholder="e.g. Aanya Sharma" />
            {fieldError('student_name')}
          </div>
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-student_phone">Phone number</label>
            <input
              {...controlProps('student_phone')}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="10-digit mobile number"
            />
            {fieldError('student_phone')}
          </div>
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-instructor_name">Instructor</label>
            <div className="ds-form__control-wrap">
              <UserRound className="ds-form__control-icon" aria-hidden="true" />
              <select {...controlProps('instructor_name')} className="ds-form__control ds-form__control--icon">
                <option value="">Select instructor</option>
                {instructors.map((instructor) => (
                  <option key={instructor} value={instructor}>{instructor}</option>
                ))}
              </select>
            </div>
            {fieldError('instructor_name')}
          </div>
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-lesson_type">Lesson type</label>
            <select {...controlProps('lesson_type')}>
              <option value="">Select lesson type</option>
              {LESSON_TYPES.map((lesson) => <option key={lesson} value={lesson}>{lesson}</option>)}
            </select>
            {fieldError('lesson_type')}
          </div>
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-schedule_date">Date</label>
            <div className="ds-form__control-wrap">
              <CalendarDays className="ds-form__control-icon" aria-hidden="true" />
              <input {...controlProps('schedule_date')} type="date" className="ds-form__control ds-form__control--icon" />
            </div>
            {fieldError('schedule_date')}
          </div>
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-time_slot">Time slot</label>
            <div className="ds-form__control-wrap">
              <Clock3 className="ds-form__control-icon" aria-hidden="true" />
              <select {...controlProps('time_slot')} className="ds-form__control ds-form__control--icon">
                <option value="">Select time slot</option>
                {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
              </select>
            </div>
            {fieldError('time_slot')}
          </div>
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-fee_amount">Fee (₹)</label>
            <div className="ds-form__control-wrap">
              <IndianRupee className="ds-form__control-icon" aria-hidden="true" />
              <input
                {...controlProps('fee_amount')}
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                className="ds-form__control ds-form__control--icon"
              />
            </div>
            {fieldError('fee_amount')}
          </div>
          <div className="ds-form__field">
            <label className="ds-form__label" htmlFor="item-form-payment_status">Payment status</label>
            <select {...controlProps('payment_status')}>
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
            </select>
            {fieldError('payment_status')}
          </div>
        </div>
        {submitError && <p className="ds-form__alert" role="alert">{submitError}</p>}
        <div className="ds-form__submit-row">
          <button className="ds-form__submit" type="submit" disabled={isSubmitting}>
            <Check className="ds-form__submit-icon" aria-hidden="true" />
            {isSubmitting ? 'Saving session…' : 'Schedule session'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default ItemForm
