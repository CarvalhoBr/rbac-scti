import knex from "knex";
const config = require('../../../knexfile.js')

const connection = knex(config)

export default connection;