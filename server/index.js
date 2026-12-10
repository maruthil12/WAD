import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
const TABLE = 'driving_sessions';

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Driving School API running' });
});

// 1. READ: Get all driving sessions (with optional search & filters)
app.get('/api/sessions', async (req, res) => {
  const { search, payment_status, lesson_status } = req.query;

  let query = supabase
    .from(TABLE)
    .select('*')
    .order('id', { ascending: false });

  if (payment_status && payment_status !== 'All') {
    query = query.eq('payment_status', payment_status);
  }
  if (lesson_status && lesson_status !== 'All') {
    query = query.eq('lesson_status', lesson_status);
  }
  if (search && search.trim()) {
    query = query.or(`student_name.ilike.%${search}%,instructor_name.ilike.%${search}%`);
  }

  const { data, error } = await query;
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// 2. CREATE: Book a new student driving session
app.post('/api/sessions', async (req, res) => {
  const {
    student_name,
    student_phone,
    instructor_name,
    lesson_type,
    schedule_date,
    time_slot,
    fee_amount,
    payment_status,
  } = req.body;

  if (!student_name?.trim() || !student_phone?.trim() || !instructor_name?.trim() || !schedule_date) {
    return res.status(400).json({ error: 'Student name, phone, instructor, and date are required.' });
  }

  const { data, error } = await supabase
    .from(TABLE)
    .insert([
      {
        student_name: student_name.trim(),
        student_phone: student_phone.trim(),
        instructor_name: instructor_name.trim(),
        lesson_type: lesson_type || 'LMV Car',
        schedule_date,
        time_slot: time_slot || '09:00 AM - 10:00 AM',
        fee_amount: Number(fee_amount) || 1500,
        payment_status: payment_status || 'Pending',
        lesson_status: 'Scheduled',
      },
    ])
    .select();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data[0]);
});

// 3. UPDATE: Toggle payment_status or lesson_status
app.put('/api/sessions/:id', async (req, res) => {
  const { data, error } = await supabase
    .from(TABLE)
    .update(req.body)
    .eq('id', req.params.id)
    .select();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data[0]);
});

// 4. DELETE: Cancel / remove a session
app.delete('/api/sessions/:id', async (req, res) => {
  const { error } = await supabase.from(TABLE).delete().eq('id', req.params.id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: 'Session deleted successfully' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Driving School Server running on http://localhost:${PORT}`));