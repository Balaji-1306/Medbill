const { dbPath, initDatabase } = require("./sqlite-lib");

initDatabase()
  .then(() => {
    console.log(`Initialized ${dbPath}`);
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
