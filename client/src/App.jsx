import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getSessions, createSession, updateSession, deleteSession } from './services/api';
import Navbar from './components/Navbar';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import './App.css';

const DEMO_ENROLLMENTS = [
  {
    student_name: 'Aarav Mehta',
    student_phone: '9876543210',
    instructor_name: 'Ravi Kumar',
    lesson_type: 'LMV Car',
    dateOffset: 1,
    time_slot: '09:00 AM - 10:00 AM',
    fee_amount: 1500,
    payment_status: 'Paid',
  },
  {
    student_name: 'Diya Nair',
    student_phone: '8765432109',
    instructor_name: 'Suresh Rao',
    lesson_type: 'Two-Wheeler',
    dateOffset: 2,
    time_slot: '11:00 AM - 12:00 PM',
    fee_amount: 1000,
    payment_status: 'Pending',
  },
  {
    student_name: 'Kabir Shah',
    student_phone: '7654321098',
    instructor_name: 'Arun Kumar',
    lesson_type: 'Highway Practice',
    dateOffset: 3,
    time_slot: '03:00 PM - 04:00 PM',
    fee_amount: 2000,
    payment_status: 'Paid',
  },
  {
    student_name: 'Meera Iyer',
    student_phone: '9123456780',
    instructor_name: 'Ravi Kumar',
    lesson_type: 'RTO Mock Test',
    dateOffset: 4,
    time_slot: '05:00 PM - 06:00 PM',
    fee_amount: 1800,
    payment_status: 'Pending',
  },
];

const PROGRAMS = [
  {
    lessonType: 'LMV Car',
    title: 'LMV Car Training',
    description: 'Build confident, everyday driving skills in a dual-control training car.',
    fee: 1500,
    duration: '10 guided lessons',
    vehicle: 'Manual & automatic cars',
    icon: '🚘',
    tag: 'Most popular',
  },
  {
    lessonType: 'Two-Wheeler',
    title: 'Two-Wheeler Gear / Non-Gear',
    description: 'Learn balance, road awareness, and safe riding for city traffic.',
    fee: 1000,
    duration: '8 guided lessons',
    vehicle: 'Gear & non-gear bikes',
    icon: '🏍',
    tag: 'All skill levels',
  },
  {
    lessonType: 'Highway Practice',
    title: 'Highway Defensive Practice',
    description: 'Practice lane discipline, hazard awareness, and highway confidence.',
    fee: 2000,
    duration: '5 focused sessions',
    vehicle: 'Dual-control LMV car',
    icon: '🛣',
    tag: 'Advanced',
  },
  {
    lessonType: 'RTO Mock Test',
    title: 'RTO Mock Test & License Prep',
    description: 'Get test-ready with mock routes, manoeuvres, and practical guidance.',
    fee: 1800,
    duration: '3 prep sessions',
    vehicle: 'RTO-style practice route',
    icon: '🪪',
    tag: 'Test preparation',
  },
];

const INSTRUCTORS = [
  {
    name: 'Ravi Kumar',
    role: 'Senior LMV Specialist',
    initials: 'RK',
    specialty: 'Patient, step-by-step coaching for new car drivers.',
  },
  {
    name: 'Suresh Rao',
    role: 'RTO Test & Traffic Rules Expert',
    initials: 'SR',
    specialty: 'Practical test preparation and confident road decisions.',
  },
  {
    name: 'Arun Kumar',
    role: 'Two-Wheeler & Highway Coach',
    initials: 'AK',
    specialty: 'Safe riding fundamentals and defensive highway practice.',
  },
];

const getDateFromToday = (offsetDays) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatCurrency = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`;

function HomePage({
  activeStudents,
  selectedLessonType,
  onSubmit,
  onNavigate,
  onBookLesson,
  onCourseSelect,
}) {
  return (
    <main className="landing-page">
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-eyebrow"><span /> Learn smart. Drive safe.</span>
            <h1>Master Safe &amp; Confident Driving with Certified RTO Instructors</h1>
            <p className="hero-subtitle">
              Practical, patient coaching for every road ahead. Learn at your pace with
              certified instructors and a training plan built around you.
            </p>
            <div className="hero-actions">
              <button type="button" className="hero-primary-button" onClick={onBookLesson}>
                Book Session <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="hero-secondary-button" onClick={() => onNavigate('courses')}>
                Courses &amp; Fees
              </button>
            </div>
            <div className="hero-proof">
              <span className="proof-avatars" aria-hidden="true"><i>RK</i><i>SR</i><i>AK</i></span>
              <span>Friendly instructors. Real road confidence.</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="DrivePro training vehicle illustration" role="img">
            <div className="hero-visual-glow" />
            <div className="visual-topline">
              <span>YOUR NEXT MILE STARTS HERE</span>
              <span className="visual-live"><i /> Academy live</span>
            </div>
            <div className="road-art">
              <div className="road-sun" />
              <div className="road-hill road-hill-back" />
              <div className="road-hill road-hill-front" />
              <svg className="hero-car-art" viewBox="0 0 480 230" fill="none" aria-hidden="true">
                <path d="m93 147 26-55c7-15 20-24 38-26l112-12c20-2 37 4 51 18l53 53 34 8c14 3 24 15 24 29v23H61v-19c0-10 5-18 15-22l17-7Z" fill="#F8FAFC" />
                <path d="m137 94 23-1 104-11c13-1 25 3 34 12l31 33H117l20-33Z" fill="#BFDBFE" />
                <path d="m175 91 89-9c13-1 24 3 33 12l31 33H171l4-36Z" fill="#DBEAFE" />
                <path d="m167 91-4 36h-46l20-33 30-3ZM290 89l47 44h-9l-39-45 1 1Z" fill="#93C5FD" />
                <path d="M92 147h52m197 0h48" stroke="#1E3A8A" strokeWidth="8" strokeLinecap="round" />
                <path d="M69 163h34m328 0h-34" stroke="#F59E0B" strokeWidth="9" strokeLinecap="round" />
                <circle cx="145" cy="177" r="31" fill="#0F172A" />
                <circle cx="145" cy="177" r="15" fill="#CBD5E1" />
                <circle cx="356" cy="177" r="31" fill="#0F172A" />
                <circle cx="356" cy="177" r="15" fill="#CBD5E1" />
              </svg>
              <div className="road-line" />
            </div>
            <div className="visual-caption">
              <span className="visual-check">✓</span>
              <span><strong>Confidence comes with practice</strong><small>One lesson at a time</small></span>
              <span className="visual-arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div><strong>{activeStudents.toLocaleString('en-IN')}</strong><span>Active Students</span></div>
          <div><strong>3</strong><span>Certified Instructors</span></div>
          <div><strong>98%</strong><span>RTO Pass Rate</span></div>
          <div className="hero-stats-note"><span className="stats-spark">✦</span> Safer drivers. Stronger journeys.</div>
        </div>
      </section>

      <section className="landing-section programs-section">
        <div className="section-title-row">
          <div>
            <span className="section-eyebrow">FIND YOUR ROAD</span>
            <h2>Popular training programs</h2>
            <p>Expert instruction for your goals, schedule, and experience level.</p>
          </div>
          <button type="button" className="text-link-button" onClick={() => onNavigate('courses')}>
            View all courses <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="program-card-grid">
          {PROGRAMS.map((program, index) => (
            <article className="program-card" key={program.lessonType}>
              <div className="program-card-top">
                <span className={`program-icon program-icon-${index}`} aria-hidden="true">{program.icon}</span>
                <span className="program-tag">{program.tag}</span>
              </div>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              <div className="program-card-meta">
                <span>◷ {program.duration}</span>
                <span>◇ {program.vehicle}</span>
              </div>
              <div className="program-card-bottom">
                <strong>{formatCurrency(program.fee)} <small>/ package</small></strong>
                <button type="button" className="program-book-button" onClick={() => onCourseSelect(program.lessonType)}>
                  Book This Course <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookingSection
        selectedLessonType={selectedLessonType}
        onSubmit={onSubmit}
        onNavigate={onNavigate}
      />
      <WhyDrivePro />
      <CalloutBanner onBookLesson={onBookLesson} />
      
      <footer className="academy-footer">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">D</span>
          <div><strong>DrivePro Academy</strong><span>Driving confidence, one lesson at a time.</span></div>
        </div>
        <div className="footer-detail"><span>ACADEMY HOURS</span><strong>Mon–Sat · 7:00 AM–6:00 PM</strong><small>Sunday by appointment</small></div>
        <div className="footer-detail"><span>CONTACT</span><a href="mailto:hello@drivepro.academy">hello@drivepro.academy</a><a href="tel:+918000012345">+91 80000 12345</a></div>
        <small className="footer-copyright">© {new Date().getFullYear()} DrivePro Academy</small>
      </footer>
    </main>
    
  );
}

function BookingSection({ selectedLessonType, onSubmit, onNavigate }) {
  return (
    <section className="home-booking-section" id="booking-section">
      <div className="home-booking-inner">
        <div className="home-booking-copy">
          <span className="section-eyebrow">YOUR FIRST STEP</span>
          <h2>Book a lesson</h2>
          <p>Tell us what you’re looking for. Our team will help you get started with the right instructor and schedule.</p>
          <div className="booking-benefits">
            <span><i>✓</i> Friendly certified instructors</span>
            <span><i>✓</i> Flexible lesson times</span>
            <span><i>✓</i> Clear fees, no surprises</span>
          </div>
        </div>
        <div className="home-booking-form">
          <ItemForm
            key={selectedLessonType}
            onSubmit={onSubmit}
            initialLessonType={selectedLessonType}
          />
          <p className="booking-confirmation">
            Already have a booking?
            <button type="button" onClick={() => onNavigate('dashboard')}>View bookings in Live Dashboard <span aria-hidden="true">→</span></button>
          </p>
        </div>
      </div>
    </section>
  );
}

function WhyDrivePro() {
  const features = [
    { icon: '◉', title: 'Dual-Control Training Cars', detail: 'Practice with an instructor ready to support every turn.' },
    { icon: '◷', title: 'Flexible Morning & Evening Slots', detail: 'Choose a time that fits around work, college, and life.' },
    { icon: '▤', title: 'Digital Fee & Progress Tracking', detail: 'Keep lessons, payments, and progress clear in one place.' },
  ];

  return (
    <section className="why-section">
      <div className="why-inner">
        <div className="why-intro">
          <span className="section-eyebrow">THE DRIVEPRO DIFFERENCE</span>
          <h2>More than lessons.<br />Confidence for life.</h2>
        </div>
        <div className="why-features">
          {features.map((feature) => (
            <article className="why-feature" key={feature.title}>
              <span className="why-feature-icon" aria-hidden="true">{feature.icon}</span>
              <div><h3>{feature.title}</h3><p>{feature.detail}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CalloutBanner({ onBookLesson }) {
  return (
    <section className="callout-wrap">
      <div className="callout-banner">
        <div><span className="section-eyebrow">READY WHEN YOU ARE</span><h2>Your driving journey starts with one lesson.</h2></div>
        <button type="button" className="hero-primary-button" onClick={onBookLesson}>Book a Lesson <span aria-hidden="true">→</span></button>
      </div>
    </section>
  );
}

function CoursesPage({ onCourseSelect }) {
  return (
    <main className="inner-page">
      <section className="page-intro courses-intro">
        <span className="hero-eyebrow"><span /> PROGRAMS &amp; PRICING</span>
        <h1>Choose the right course for your next mile.</h1>
        <p>Transparent packages, experienced coaches, and a clear path from first lesson to confident driving.</p>
      </section>
      <section className="landing-section course-detail-section">
        <div className="section-title-row">
          <div><span className="section-eyebrow">COURSES &amp; FEES</span><h2>Training packages</h2><p>Compare what’s included and enroll whenever you’re ready.</p></div>
        </div>
        <div className="course-comparison">
          <div className="course-comparison-head"><span>PROGRAM</span><span>DURATION</span><span>VEHICLE / FORMAT</span><span>PACKAGE FEE</span><span /></div>
          {PROGRAMS.map((program) => (
            <article className="course-comparison-row" key={program.lessonType}>
              <div className="course-program-cell">
                <span className="course-row-icon" aria-hidden="true">{program.icon}</span>
                <span><strong>{program.title}</strong><small>{program.description}</small></span>
              </div>
              <span className="course-detail-cell"><small className="mobile-detail-label">DURATION</small>{program.duration}</span>
              <span className="course-detail-cell"><small className="mobile-detail-label">VEHICLE / FORMAT</small>{program.vehicle}</span>
              <strong className="course-fee-cell">{formatCurrency(program.fee)}</strong>
              <button type="button" className="enroll-button" onClick={() => onCourseSelect(program.lessonType)}>Enroll Now <span aria-hidden="true">→</span></button>
            </article>
          ))}
        </div>
        <p className="course-note">Package fees are shown in INR. Our team can help tailor lesson frequency to your availability.</p>
      </section>
      <WhyDrivePro />
    </main>
  );
}

function AboutPage() {
  return (
    <main className="inner-page">
      <section className="page-intro about-intro">
        <span className="hero-eyebrow"><span /> ABOUT DRIVEPRO</span>
        <h1>Patient teaching. Safer roads.</h1>
        <p>We help new and returning drivers build the skills, awareness, and confidence to make every journey safer.</p>
      </section>
      <section className="about-overview landing-section">
        <div className="about-overview-copy">
          <span className="section-eyebrow">OUR APPROACH</span>
          <h2>Learn at your pace, with safety at every turn.</h2>
          <p>DrivePro Academy combines structured practical lessons with supportive coaching. Each session focuses on real-world decision-making, clear progress, and the habits that make confident drivers.</p>
          <ul className="safety-list">
            <li><span>✓</span> Certified instructors and learner-first coaching</li>
            <li><span>✓</span> Dual-control vehicles for supported practice</li>
            <li><span>✓</span> Road awareness and defensive driving in every program</li>
          </ul>
        </div>
        <div className="safety-card">
          <span className="safety-card-icon" aria-hidden="true">✦</span>
          <span className="section-eyebrow">OUR PROMISE</span>
          <h3>Every student deserves to feel safe, supported, and ready for the road.</h3>
          <p>Our instructors guide your progress with care, clear feedback, and practical goals.</p>
        </div>
      </section>
      <section className="landing-section instructors-section">
        <div className="section-title-row">
          <div><span className="section-eyebrow">MEET YOUR COACHES</span><h2>Learn from experienced instructors</h2><p>Supportive experts who make every lesson count.</p></div>
        </div>
        <div className="instructor-grid">
          {INSTRUCTORS.map((instructor, index) => (
            <article className="instructor-card" key={instructor.name}>
              <div className={`instructor-avatar instructor-avatar-${index}`} aria-hidden="true">{instructor.initials}</div>
              <span className="instructor-certified"><span>✓</span> Certified instructor</span>
              <h3>{instructor.name}</h3>
              <strong>{instructor.role}</strong>
              <p>{instructor.specialty}</p>
            </article>
          ))}
        </div>
      </section>
      <footer className="academy-footer">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">D</span>
          <div><strong>DrivePro Academy</strong><span>Driving confidence, one lesson at a time.</span></div>
        </div>
        <div className="footer-detail"><span>ACADEMY HOURS</span><strong>Mon–Sat · 7:00 AM–6:00 PM</strong><small>Sunday by appointment</small></div>
        <div className="footer-detail"><span>CONTACT</span><a href="mailto:hello@drivepro.academy">hello@drivepro.academy</a><a href="tel:+918000012345">+91 80000 12345</a></div>
        <small className="footer-copyright">© {new Date().getFullYear()} DrivePro Academy</small>
      </footer>
    </main>
  );
}

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [lessonFilter, setLessonFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [apiOnline, setApiOnline] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [activePage, setActivePage] = useState('home');
  const [selectedLessonType, setSelectedLessonType] = useState('LMV Car');
  const [bookingRequest, setBookingRequest] = useState(0);
  const toastSequence = useRef(0);

  const notify = useCallback((message, tone = 'success') => {
    toastSequence.current += 1;
    setToast({ id: toastSequence.current, message, tone });
  }, []);

  const refreshSessions = useCallback(async () => {
    try {
      const data = await getSessions();
      const records = Array.isArray(data) ? data : [];
      setSessions(records);
      setApiOnline(true);
      return records;
    } catch (error) {
      setApiOnline(false);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getSessions()
      .then((data) => {
        if (!active) return;
        setSessions(Array.isArray(data) ? data : []);
        setApiOnline(true);
      })
      .catch((error) => {
        console.error(error);
        if (active) {
          setApiOnline(false);
          notify('Could not connect to the DrivePro API.', 'error');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [notify]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!bookingRequest || activePage !== 'home') return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activePage, bookingRequest]);

  const refreshAfterMutation = async () => {
    try {
      await refreshSessions();
    } catch (error) {
      console.error(error);
      notify('Change saved, but sessions could not be refreshed.', 'error');
    }
  };

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookLesson = () => {
    setActivePage('home');
    setBookingRequest((current) => current + 1);
  };

  const handleCourseSelect = (lessonType) => {
    setSelectedLessonType(lessonType);
    setActivePage('home');
    setBookingRequest((current) => current + 1);
  };

  const handleAddSession = async (formData) => {
    try {
      await createSession(formData);
      notify('Student enrollment added.');
      await refreshAfterMutation();
    } catch (error) {
      notify(error.message || 'Could not add the enrollment.', 'error');
      throw error;
    }
  };

  const handleToggleLesson = async (session) => {
    const nextStatus = {
      Scheduled: 'In Progress',
      'In Progress': 'Completed',
      Completed: 'Scheduled',
    }[session.lesson_status] || 'Scheduled';
    await updateSession(session.id, { lesson_status: nextStatus });
    notify(`Lesson marked ${nextStatus.toLowerCase()}.`);
    await refreshAfterMutation();
  };

  const handleTogglePayment = async (session) => {
    const nextPayment = session.payment_status === 'Paid' ? 'Pending' : 'Paid';
    await updateSession(session.id, { payment_status: nextPayment });
    notify(nextPayment === 'Paid' ? 'Payment marked as paid.' : 'Payment marked as pending.');
    await refreshAfterMutation();
  };

  const handleDeleteSession = async (id) => {
    await deleteSession(id);
    notify('Enrollment deleted.');
    await refreshAfterMutation();
  };

  const handleLoadDemo = async () => {
    setDemoLoading(true);
    let createdCount = 0;
    try {
      for (const { dateOffset, ...enrollment } of DEMO_ENROLLMENTS) {
        await createSession({
          ...enrollment,
          schedule_date: getDateFromToday(dateOffset),
        });
        createdCount += 1;
      }
      notify('4 demo enrollments loaded.');
      await refreshAfterMutation();
    } catch (error) {
      console.error(error);
      notify(
        createdCount
          ? `${createdCount} of 4 demo enrollments were added.`
          : error.message || 'Could not load demo enrollments.',
        'error',
      );
      await refreshAfterMutation();
    } finally {
      setDemoLoading(false);
    }
  };

  const totalBookings = sessions.length;
  const completedCount = sessions.filter((session) => session.lesson_status === 'Completed').length;
  const totalRevenue = sessions
    .filter((session) => session.payment_status === 'Paid')
    .reduce((sum, session) => sum + Number(session.fee_amount || 0), 0);
  const pendingAmount = sessions
    .filter((session) => session.payment_status === 'Pending')
    .reduce((sum, session) => sum + Number(session.fee_amount || 0), 0);
  const activeStudents = useMemo(() => new Set(
    sessions
      .filter((session) => session.lesson_status !== 'Completed')
      .map((session) => session.student_name)
      .filter(Boolean),
  ).size, [sessions]);

  const instructorWorkload = useMemo(() => (
    ['Ravi Kumar', 'Suresh Rao', 'Arun Kumar'].map((instructor) => ({
      instructor,
      initials: instructor.split(' ').map((part) => part[0]).join(''),
      count: sessions.filter(
        (session) => session.instructor_name === instructor && session.lesson_status !== 'Completed',
      ).length,
    }))
  ), [sessions]);

  return (
    <div className="app-wrapper">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onBookLesson={handleBookLesson}
        totalBookings={totalBookings}
        completedCount={completedCount}
        totalRevenue={totalRevenue}
        pendingAmount={pendingAmount}
        apiOnline={apiOnline}
      />

      {activePage === 'home' && (
        <HomePage
          activeStudents={activeStudents}
          selectedLessonType={selectedLessonType}
          onSubmit={handleAddSession}
          onNavigate={navigateTo}
          onBookLesson={handleBookLesson}
          onCourseSelect={handleCourseSelect}
        />
      )}

      {activePage === 'courses' && <CoursesPage onCourseSelect={handleCourseSelect} />}

      {activePage === 'about' && <AboutPage />}

      {activePage === 'dashboard' && (
        <main className="dashboard-page">
          <section className="dashboard-extras" aria-label="Academy operations">
            <div className="workload-strip">
              <div className="workload-heading">
                <span className="workload-icon" aria-hidden="true">⌁</span>
                <div>
                  <h2>Instructor Workload</h2>
                  <p>Current active enrollments by instructor</p>
                </div>
              </div>
              <div className="workload-items">
                {instructorWorkload.map(({ instructor, initials, count }) => (
                  <div className="workload-item" key={instructor}>
                    <span className="workload-avatar">{initials}</span>
                    <span>{instructor}</span>
                    <strong>{count}</strong>
                  </div>
                ))}
              </div>
              {sessions.length === 0 && !loading && (
                <button className="demo-button" type="button" onClick={handleLoadDemo} disabled={demoLoading}>
                  {demoLoading ? 'Loading demo enrollments…' : '⚡ Load 4 Demo Enrollments'}
                </button>
              )}
            </div>
          </section>

          <section className="dashboard-sessions" aria-label="Driving session management">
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
              onNewBooking={handleBookLesson}
            />
          </section>
        </main>
      )}

      {toast && (
        <div className={`toast toast-${toast.tone}`} role="status" key={toast.id}>
          <span className="toast-mark" aria-hidden="true">{toast.tone === 'error' ? '!' : '✓'}</span>
          {toast.message}
          <button type="button" aria-label="Dismiss notification" onClick={() => setToast(null)}>×</button>
        </div>
      )}
    </div>
  );
}