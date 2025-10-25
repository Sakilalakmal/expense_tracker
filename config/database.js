const { neon } = require('@neondatabase/serverless');
const dotenv = require('dotenv');
dotenv.config();

//create a sql connection using url
const sql = neon(process.env.DATABASE_URL);

module.exports = { sql };