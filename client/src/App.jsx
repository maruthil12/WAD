import { useCallback, useEffect, useState } from 'react';
import { getSessions, createSession, updateSession, deleteSession } from './services/api';
import Navbar from './components/Navbar';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import './App.css';

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [lessonFilter, setLessonFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchSessions = useCallback(() => (
    getSessions(search, paymentFilter, lessonFilter)
  ), [search, paymentFilter, lessonFilter]);

  const loadSessions = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchSessions();
      setSessions(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [fetchSessions]);

  useEffect(() => {
    let active = true;
    fetchSessions()
      .then((data) => {
        if (active) setSessions(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchSessions]);

  const handleAddSession = async (formData) => {
    await createSession(formData);
    loadSessions();
  };

  const handleToggleLesson = async (session) => {
    const nextStatus = session.lesson_status === 'Completed' ? 'Scheduled' : 'Completed';
    await updateSession(session.id, { lesson_status: nextStatus });
    loadSessions();
  };

  const handleTogglePayment = async (session) => {
    const nextPayment = session.payment_status === 'Paid' ? 'Pending' : 'Paid';
    await updateSession(session.id, { payment_status: nextPayment });
    loadSessions();
  };

  const handleDeleteSession = async (id) => {
    await deleteSession(id);
    loadSessions();
  };

  // Summary metrics for Navbar / Dashboard cards
  const totalBookings = sessions.length;
  const completedCount = sessions.filter((s) => s.lesson_status === 'Completed').length;
  const totalRevenue = sessions
    .filter((s) => s.payment_status === 'Paid')
    .reduce((sum, s) => sum + Number(s.fee_amount || 0), 0);
  const pendingAmount = sessions
    .filter((s) => s.payment_status === 'Pending')
    .reduce((sum, s) => sum + Number(s.fee_amount || 0), 0);

  return (
    <div className="app-wrapper">
      <Navbar
        totalBookings={totalBookings}
        completedCount={completedCount}
        totalRevenue={totalRevenue}
        pendingAmount={pendingAmount}
      />

      <main className="dashboard-grid">
        <section className="form-section">
          <ItemForm onSubmit={handleAddSession} />
        </section>

        <section className="list-section">
          <ItemList
            sessions={sessions}
            loading={loading}
            search={search}
            onSearchChange={setSearch}
            paymentFilter={paymentFilter}
            onPaymentFilterChange={setPaymentFilter}
            lessonFilter={lessonFilter}
            onLessonFilterChange={setLessonFilter}
            onToggleLesson={handleToggleLesson}
            onTogglePayment={handleTogglePayment}
            onDelete={handleDeleteSession}
          />
        </section>
      </main>
    </div>
  );
}