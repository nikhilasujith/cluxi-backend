import pool from '../config/db.js';

// CREATE contact message (from user form)
export async function createContactMessage(req, res) {
  try {
    const { name, phone, place, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    await pool.query(
      `INSERT INTO contact_messages (name, phone, place, message)
       VALUES (?, ?, ?, ?)`,
      [name, phone, place || null, message]
    );

    res.status(201).json({ message: 'Message sent successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

// GET all messages (admin)
export async function getAllContactMessages(req, res) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM contact_messages ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
}

// DELETE message (admin)
export async function deleteContactMessage(req, res) {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM contact_messages WHERE id = ?',
      [id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: 'Message not found' });
    }

    res.json({ message: 'Message deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete message' });
  }
}
