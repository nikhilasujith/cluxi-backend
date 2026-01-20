import pool from '../config/db.js';

export const getGalleryItems = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM gallery ORDER BY createdAt DESC'
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch gallery' });
  }
};

export const getGalleryById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      'SELECT * FROM gallery WHERE id = ?',
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch gallery item' });
  }
};
// ADD GALLERY ITEM
export const addGallery = async (req, res) => {
  try {
    const { caption, category } = req.body;

    // ✅ store full path like offers
    const imagePath = req.file
      ? `uploads/gallery/${req.file.filename}`
      : null;

    const [result] = await pool.query(
      'INSERT INTO gallery (image, caption, category) VALUES (?, ?, ?)',
      [imagePath, caption, category]
    );

    res.status(201).json({
      message: 'Gallery item added',
      id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to add gallery item' });
  }
};


// UPDATE GALLERY ITEM
export const updateGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const { caption, category } = req.body;

    // 1️⃣ Get existing image path
    const [rows] = await pool.query(
      'SELECT image FROM gallery WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }

    let imagePath = rows[0].image;

    // 2️⃣ If new image uploaded, use full path
    if (req.file) {
      imagePath = `uploads/gallery/${req.file.filename}`;
    }

    // 3️⃣ Update DB
    await pool.query(
      'UPDATE gallery SET image=?, caption=?, category=? WHERE id=?',
      [imagePath, caption, category, id]
    );

    res.json({ message: 'Gallery item updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update gallery item' });
  }
};


// DELETE GALLERY ITEM
export const deleteGallery = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM gallery WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }

    res.json({ message: 'Gallery item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete gallery item' });
  }
};
