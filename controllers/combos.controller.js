import pool from '../config/db.js';

export const getAllCombos = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM combos ORDER BY created_at DESC'
    );
    return res.json(rows);
  } catch (error) {
    console.error('getAllCombos error:', error);
    return res.status(500).json({ message: 'Failed to fetch combos' });
  }
};

export const getComboById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM combos WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Combo not found' });
    }

    return res.json(rows[0]);
  } catch (error) {
    console.error('getComboById error:', error);
    return res.status(500).json({ message: 'Failed to fetch combo' });
  }
};
export const updateCombo = async (req, res) => {
  try {
    const { id } = req.params;
    const { combo_name, description, price, is_available } = req.body;

    const [result] = await pool.query(
      `UPDATE combos
       SET combo_name = ?, description = ?, price = ?, is_available = ?
       WHERE id = ?`,
      [combo_name, description, price, is_available, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Combo not found' });
    }

    return res.json({ success: true });
  } catch (error) {
    console.error('updateCombo error:', error);
    return res.status(500).json({ message: 'Failed to update combo' });
  }
};
export const addCombo = async (req, res) => {
  try {
    const { combo_name, description, price, is_available } = req.body;

    await pool.query(
      `INSERT INTO combos (combo_name, description, price, is_available)
       VALUES (?, ?, ?, ?)`,
      [combo_name, description, price, is_available]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('addCombo error:', error);
    res.status(500).json({ message: 'Failed to add combo' });
  }
};
export const deleteCombo = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM combos WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Combo not found' });
    }

    return res.json({ success: true });
  } catch (error) {
    console.error('deleteCombo error:', error);
    return res.status(500).json({ message: 'Failed to delete combo' });
  }
};


// export const deleteCombo = async (req, res) => {
//   try {
//     const { id } = req.params;
//     console.log('BACKEND DELETE ID:', id);
//   }}