import express from 'express';
import cors from 'cors';
import { all, get, initDatabase, run } from './db.js';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'API server is running' });
});

app.get('/api/students', async (req, res) => {
  try {
    const keyword = (req.query.keyword || '').trim();
    let rows;

    if (keyword) {
      const word = `%${keyword}%`;
      rows = await all(
        `SELECT * FROM students
         WHERE student_id LIKE ? OR name LIKE ? OR department LIKE ? OR course LIKE ? OR email LIKE ?
         ORDER BY id DESC`,
        [word, word, word, word, word]
      );
    } else {
      rows = await all('SELECT * FROM students ORDER BY id DESC');
    }

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: '查詢失敗', error: err.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const { student_id, name, department, course, email } = req.body;
    if (!student_id || !name || !department || !course || !email) {
      return res.status(400).json({ message: '請輸入完整學生資料' });
    }

    const result = await run(
      'INSERT INTO students (student_id, name, department, course, email) VALUES (?, ?, ?, ?, ?)',
      [student_id, name, department, course, email]
    );
    const student = await get('SELECT * FROM students WHERE id = ?', [result.id]);
    res.status(201).json(student);
  } catch (err) {
    const message = err.message.includes('UNIQUE') ? '學號不可重複' : '新增失敗';
    res.status(500).json({ message, error: err.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { student_id, name, department, course, email } = req.body;

    await run(
      `UPDATE students
       SET student_id = ?, name = ?, department = ?, course = ?, email = ?
       WHERE id = ?`,
      [student_id, name, department, course, email, id]
    );

    const student = await get('SELECT * FROM students WHERE id = ?', [id]);
    if (!student) {
      return res.status(404).json({ message: '找不到學生資料' });
    }
    res.json(student);
  } catch (err) {
    const message = err.message.includes('UNIQUE') ? '學號不可重複' : '修改失敗';
    res.status(500).json({ message, error: err.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await run('DELETE FROM students WHERE id = ?', [id]);
    if (result.changes === 0) {
      return res.status(404).json({ message: '找不到學生資料' });
    }
    res.json({ message: '刪除成功' });
  } catch (err) {
    res.status(500).json({ message: '刪除失敗', error: err.message });
  }
});

initDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`SQLite API server started: http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Database initialization failed:', err);
  });
