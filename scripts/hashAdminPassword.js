import bcrypt from 'bcrypt';
import pool from '../config/db.js';

const hashPassword = async () => {
  const hashed = await bcrypt.hash('cluxi@kan26', 10);
  await pool.query(
    'UPDATE admin SET password = ? WHERE username = ?',
    [hashed, 'admin']
  );
  console.log('Password hashed successfully');
};

hashPassword();
