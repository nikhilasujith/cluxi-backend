import pool from '../config/db.js';

export const getAllOffers = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM offers ORDER BY createdAt DESC'
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch offers' });
  }
};
export const getLatestOffers = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM offers ORDER BY createdAt DESC LIMIT 3'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch latest offers' });
  }
};
// ADD OFFER
export const addOffer = async (req, res) => {
  try {
    const { category } = req.body;

    // ✅ always store full path
    const imagePath = req.file
      ? `uploads/offers/${req.file.filename}`
      : null;

    const [result] = await pool.query(
      'INSERT INTO offers (image, category) VALUES (?, ?)',
      [imagePath, category]
    );

    res.status(201).json({
      message: 'Offer added',
      id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to add offer' });
  }
};

// DELETE OFFER
export const deleteOffer = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM offers WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    res.json({ message: 'Offer deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete offer' });
  }
};
// UPDATE OFFER
export const updateOffer = async (req, res) => {
  try {
    const { id } = req.params;
    const { category } = req.body;

    // 1️⃣ get existing image
    const [rows] = await pool.query(
      'SELECT image FROM offers WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    let imagePath = rows[0].image;

    // 2️⃣ if new image uploaded → overwrite
    if (req.file) {
      imagePath = `uploads/offers/${req.file.filename}`;
    }

    // 3️⃣ update DB
    await pool.query(
      'UPDATE offers SET image = ?, category = ? WHERE id = ?',
      [imagePath, category, id]
    );

    res.json({ message: 'Offer updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update offer' });
  }
};

export const getOfferById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM offers WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Offer not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch offer' });
  }
};
