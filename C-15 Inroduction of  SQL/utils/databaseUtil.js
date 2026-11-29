require("dotenv").config();
const mysql = require("mysql2");

const pool = process.env.POOL;

module.exports = pool.promise();
