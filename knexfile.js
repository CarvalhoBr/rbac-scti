// Update with your config settings.
require('dotenv').config({ quiet: true })

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
module.exports = {
  client: 'sqlite3',
  connection: {
    filename: './db.sqlite'
  },
  migrations: {
    tableName: 'migrations',
    directory: './migrations'
  },
  useNullAsDefault: true,
};
