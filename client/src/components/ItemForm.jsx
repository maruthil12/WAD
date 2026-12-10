import { useState } from 'react';

const LESSON_FEES = {
  'LMV Car': 1500,
  'Two-Wheeler': 1000,
  'Highway Practice': 2000,
  'RTO Mock Test': 1800,
};

const initialForm = {
  student_name: '',
  student_phone: '',
  instructor_name: 'Ravi Kumar',
  lesson_type: 'LMV Car',
  schedule_date: '',
  time_slot: '09:00 AM - 10:00 AM',
  fee_amount: String(LESSON_FEES['LMV Car']),
  payment_status: 'Pending',
};

const createInitialForm = (lessonType) => ({
  ...initialForm,
  lesson_type: lessonType,
  fee_amount: String(LESSON_FEES[lessonType] || LESSON_FEES['LMV Car']),
});

const fieldLabels = {
  student_name: 'Student name',
  student_phone: 'Phone number',
  instructor_name: 'Instructor',
  lesson_type: 'Lesson type',
  schedule_date: 'Lesson date',
  time_slot: 'Time slot',
  fee_amount: 'Lesson fee',
  payment_status: 'Payment status',
};

export default function ItemForm({ onSubmit, initialLessonType = 'LMV Car' }) {
  const [form, setForm] = useState(() => createInitialForm(initialLessonType));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setSubmitError('');
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.student_name.trim()) nextErrors.student_name = 'Enter the student’s full name.';
    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(form.student_phone.trim())) {
      nextErrors.student_phone = 'Enter a valid Indian mobile number (10 digits, optionally prefixed with +91).';
    }
    if (!form.instructor_name) nextErrors.instructor_name = 'Choose an instructor.';
    if (!form.schedule_date) nextErrors.schedule_date = 'Choose a lesson date.';
    if (!Number.isFinite(Number(form.fee_amount)) || Number(form.fee_amount) <= 0) {
      nextErrors.fee_amount = 'Enter a fee greater than ₹0.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSaving(true);
    try {
      await onSubmit({
        ...form,
        student_name: form.student_name.trim(),
        student_phone: form.student_phone.trim(),
        fee_amount: Number(form.fee_amount),
        payment_status: 'Pending',
      });
      setForm(createInitialForm(initialLessonType));
      setErrors({});
    } catch (error) {
      setSubmitError(error.message || 'Unable to create the enrollment. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const renderFieldError = (field) => errors[field] && (
    <span className="field-error" id={`${field}-error`} role="alert">{errors[field]}</span>
  );

  return (
    <div className="panel booking-panel">
      <div className="panel-heading">
        <span className="section-eyebrow">NEW ENROLLMENT</span>
        <h2>Book a lesson</h2>
        <p>Add a student and schedule a driving session.</p>
      </div>
      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="student-name">{fieldLabels.student_name}</label>
          <input
            id="student-name"
            name="student_name"
            value={form.student_name}
            onChange={(event) => updateField('student_name', event.target.value)}
            placeholder="e.g. Aanya Sharma"
            autoComplete="name"
            aria-invalid={Boolean(errors.student_name)}
            aria-describedby={errors.student_name ? 'student_name-error' : undefined}
          />
          {renderFieldError('student_name')}
        </div>
        <div className="form-field">
          <label htmlFor="student-phone">{fieldLabels.student_phone}</label>
          <input
            id="student-phone"
            name="student_phone"
            type="tel"
            inputMode="tel"
            value={form.student_phone}
            onChange={(event) => updateField('student_phone', event.target.value)}
            placeholder="e.g. 9876543210"
            autoComplete="tel"
            aria-invalid={Boolean(errors.student_phone)}
            aria-describedby={errors.student_phone ? 'student_phone-error' : undefined}
          />
          {renderFieldError('student_phone')}
        </div>
        <div className="form-field">
          <label htmlFor="instructor-name">{fieldLabels.instructor_name}</label>
          <select
            id="instructor-name"
            name="instructor_name"
            value={form.instructor_name}
            onChange={(event) => updateField('instructor_name', event.target.value)}
            aria-invalid={Boolean(errors.instructor_name)}
            aria-describedby={errors.instructor_name ? 'instructor_name-error' : undefined}
          >
            <option value="">Select an instructor</option>
            <option>Ravi Kumar</option>
            <option>Suresh Rao</option>
            <option>Arun Kumar</option>
          </select>
          {renderFieldError('instructor_name')}
        </div>
        <div className="form-field">
          <label htmlFor="lesson-type">{fieldLabels.lesson_type}</label>
          <select
            id="lesson-type"
            name="lesson_type"
            value={form.lesson_type}
            onChange={(event) => {
              const lessonType = event.target.value;
              setForm((current) => ({
                ...current,
                lesson_type: lessonType,
                fee_amount: String(LESSON_FEES[lessonType]),
              }));
              setErrors((current) => ({ ...current, lesson_type: '', fee_amount: '' }));
              setSubmitError('');
            }}
          >
            {Object.keys(LESSON_FEES).map((lessonType) => (
              <option key={lessonType}>{lessonType}</option>
            ))}
          </select>
          <span className="field-hint">Suggested fee: ₹{LESSON_FEES[form.lesson_type].toLocaleString('en-IN')} · You can edit it below.</span>
        </div>
        <div className="form-field">
          <label htmlFor="schedule-date">{fieldLabels.schedule_date}</label>
          <input
            id="schedule-date"
            name="schedule_date"
            type="date"
            value={form.schedule_date}
            onChange={(event) => updateField('schedule_date', event.target.value)}
            aria-invalid={Boolean(errors.schedule_date)}
            aria-describedby={errors.schedule_date ? 'schedule_date-error' : undefined}
          />
          {renderFieldError('schedule_date')}
        </div>
        <div className="form-field">
          <label htmlFor="time-slot">{fieldLabels.time_slot}</label>
          <select
            id="time-slot"
            name="time_slot"
            value={form.time_slot}
            onChange={(event) => updateField('time_slot', event.target.value)}
          >
            <option>07:00 AM - 08:00 AM</option>
            <option>09:00 AM - 10:00 AM</option>
            <option>11:00 AM - 12:00 PM</option>
            <option>01:00 PM - 02:00 PM</option>
            <option>03:00 PM - 04:00 PM</option>
            <option>05:00 PM - 06:00 PM</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="fee-amount">{fieldLabels.fee_amount} (₹)</label>
          <input
            id="fee-amount"
            name="fee_amount"
            type="number"
            min="1"
            step="1"
            value={form.fee_amount}
            onChange={(event) => updateField('fee_amount', event.target.value)}
            aria-invalid={Boolean(errors.fee_amount)}
            aria-describedby={errors.fee_amount ? 'fee_amount-error' : undefined}
          />
          {renderFieldError('fee_amount')}
        </div>
        <div className="form-field">
          <label htmlFor="payment-status">{fieldLabels.payment_status}</label>
          <input
            id="payment-status"
            name="payment_status"
            type="text"
            value={form.payment_status}
            readOnly
            aria-readonly="true"
            aria-describedby="payment-status-hint"
          />
          <span className="field-hint" id="payment-status-hint">
            New enrollments start as Pending. Update payment status from the Live Dashboard.
          </span>
        </div>
        {submitError && <div className="form-error" role="alert">{submitError}</div>}
        <button className="primary-button" type="submit" disabled={saving}>
          {saving ? 'Saving enrollment…' : '＋ Add enrollment'}
        </button>
      </form>
    </div>
  );
}
