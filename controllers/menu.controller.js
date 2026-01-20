import pool from '../config/db.js';

export const getAllMenu = async (req, res) => {
  try {
    const [rows] = await pool.query(
     'SELECT * FROM menu_items ORDER BY createdAt DESC'

    );

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch menu' });
  }
};
export const getMenuCategories = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT DISTINCT category FROM menu_items ORDER BY category ASC'
    );

    res.json(rows.map(row => row.category));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch categories' });
  }
};
export const getMenuById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM menu_items WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    return res.json(rows[0]);
  } catch (error) {
    console.error('getMenuById error:', error);
    return res.status(500).json({ message: 'Failed to fetch menu item' });
  }
};
// ADD MENU
export const addMenu = async (req, res) => {
  try {
    const { name, category, price, description } = req.body;

    const [result] = await pool.query(
      `INSERT INTO menu_items (name, category, price, description)
       VALUES (?, ?, ?, ?)`,
      [name, category, price, description]
    );

    res.status(201).json({
      message: 'Menu item added',
      id: result.insertId
    });
  } catch (error) {
    console.error('addMenu error:', error);
    res.status(500).json({ message: 'Failed to add menu item' });
  }
};

// UPDATE MENU
export const updateMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, description } = req.body;

    const [result] = await pool.query(
      `UPDATE menu_items
       SET name=?, category=?, price=?, description=?
       WHERE id=?`,
      [name, category, price, description, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json({ message: 'Menu item updated' });
  } catch (error) {
    console.error('updateMenu error:', error);
    res.status(500).json({ message: 'Failed to update menu item' });
  }
};

// DELETE MENU
export const deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM menu_items WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    console.error('deleteMenu error:', error);
    res.status(500).json({ message: 'Failed to delete menu item' });
  }
};
