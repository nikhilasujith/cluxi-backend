import pool from '../config/db.js';

/* ================= GET ALL BLOGS ================= */
export const getAllBlogs = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, author, image, createdAt FROM blog_posts ORDER BY createdAt DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch blogs' });
  }
};

/* ================= GET BLOG BY ID ================= */
export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      'SELECT * FROM blog_posts WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch blog' });
  }
};

/* ================= LATEST BLOGS ================= */
export const getLatestBlogs = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, author, image, createdAt FROM blog_posts ORDER BY createdAt DESC LIMIT 3'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch latest blogs' });
  }
};

/* ================= ADD BLOG ================= */
export const addBlog = async (req, res) => {
  try {
    const { title, author, content } = req.body;
     const imagePath = req.file
      ? `uploads/blogs/${req.file.filename}`
      : null;
    await pool.query(
      'INSERT INTO blog_posts (title, author, content, image) VALUES (?, ?, ?, ?)',
      [title, author, content, imagePath]
    );

    res.status(201).json({ message: 'Blog added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to add blog' });
  }
};

/* ================= UPDATE BLOG ================= */
export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, content } = req.body;

    // get existing image from DB
    const [rows] = await pool.query(
      'SELECT image FROM blog_posts WHERE id = ?',
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // 👇 THIS IS THE IMPORTANT PART
    let imagePath = rows[0].image;

    if (req.file) {
      imagePath = `uploads/blogs/${req.file.filename}`;
    }

    await pool.query(
      'UPDATE blog_posts SET title=?, author=?, content=?, image=? WHERE id=?',
      [title, author, content, imagePath, id]
    );

    res.json({ message: 'Blog updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update blog' });
  }
};


/* ================= DELETE BLOG ================= */
export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM blog_posts WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json({ message: 'Blog deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete blog' });
  }
};
