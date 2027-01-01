// Provide the small subset of node:sqlite used by clinic.js using SQLite in WebAssembly.
const SQL = await globalThis.initSqlJs();

export class DatabaseSync {
  #db = new SQL.Database();
  exec(sql) {
    this.#db.run(sql);
  }
  close() {
    this.#db.close();
  }
  prepare(sql) {
    const db = this.#db;
    function read(first, args) {
      const statement = db.prepare(sql);
      try {
        statement.bind(args);
        const rows = [];
        while (statement.step()) {
          const row = statement.getAsObject();
          if (first) return row;
          rows.push(row);
        }
        return first ? undefined : rows;
      } finally {
        statement.free();
      }
    }
    return {
      get: (...args) => read(true, args),
      all: (...args) => read(false, args),
      run(...args) {
        db.run(sql, args);
        const changes = db.getRowsModified();
        return {
          changes,
          get lastInsertRowid() {
            return db.exec('SELECT last_insert_rowid()')[0].values[0][0];
          },
        };
      },
    };
  }
}
