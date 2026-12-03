/**
 * Small manual connectivity check.
 *
 * Run with: node testdb.mjs
 * It opens the configured database, prints the server time, and exits.
 */
import pool from './server/config/db.js';

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.log('ERR:' + err.message);
  } else {
    console.log(res.rows[0]);
  }

  process.exit(0);
});
