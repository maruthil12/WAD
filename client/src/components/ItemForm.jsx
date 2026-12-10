import { useState } from 'react';

const initialForm = {
  student_name: '',
  student_phone: '',
  instructor_name: '',
  lesson_type: 'LMV Car',
  schedule_date: '',
  time_slot: '09:00 AM - 10:00 AM',
  fee_amount: '1500',
  payment_status: 'Pending',
};

export default function ItemForm({ onSubmit }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const session = Object.fromEntries(formData.entries());

    setSaving(true);
    setError('');
    try {
      await onSubmit(session);
      form.reset();
    } catch (submitError) {
      setError(submitError.message || 'Unable to create the enrollment. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-heading">
        <h2>Book a lesson</h2>
        <p>Add a student and schedule a driving session.</p>
      </div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="student-name">Student name</label>
          <input id="student-name" name="student_name" placeholder="e.g. Aanya Sharma" required />
        </div>
        <div className="form-field">
          <label htmlFor="student-phone">Phone number</label>
          <input id="student-phone" name="student_phone" type="tel" placeholder="e.g. 98765 43210" required />
        </div>
        <div className="form-field">
          <label htmlFor="instructor-name">Instructor</label>
          <input id="instructor-name" name="instructor_name" placeholder="Instructor name" required />
        </div>
        <div className="form-field">
          <label htmlFor="lesson-type">Lesson type</label>
          <select id="lesson-type" name="lesson_type" defaultValue={initialForm.lesson_type}>
            <option>LMV Car</option>
            <option>Two-wheeler</option>
            <option>Refresher Lesson</option>
            <option>Road Test Preparation</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="schedule-date">Lesson date</label>
          <input id="schedule-date" name="schedule_date" type="date" required />
        </div>
        <div className="form-field">
          <label htmlFor="time-slot">Time slot</label>
          <select id="time-slot" name="time_slot" defaultValue={initialForm.time_slot}>
            <option>09:00 AM - 10:00 AM</option>
            <option>10:00 AM - 11:00 AM</option>
            <option>11:00 AM - 12:00 PM</option>
            <option>01:00 PM - 02:00 PM</option>
            <option>02:00 PM - 03:00 PM</option>
            <option>03:00 PM - 04:00 PM</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="fee-amount">Lesson fee (₹)</label>
          <input id="fee-amount" name="fee_amount" type="number" min="0" step="1" defaultValue={initialForm.fee_amount} required />
        </div>
        <div className="form-field">
          <label htmlFor="payment-status">Payment status</label>
          <select id="payment-status" name="payment_status" defaultValue={initialForm.payment_status}>
            <option>Pending</option>
            <option>Paid</option>
          </select>
        </div>
        {error && <div className="form-error" role="alert">{error}</div>}
        <button className="primary-button" type="submit" disabled={saving}>
          {saving ? 'Saving enrollment…' : '＋ Add enrollment'}
        </button>
      </form>
    </div>
  );
}
