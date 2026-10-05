const odbc = require('msnodesqlv8');

const conn =
    "Driver={ODBC Driver 18 for SQL Server};" +
    "Server=ASHWAECLDB1T;" +
    "Database=AAD;" +
    "Trusted_Connection=Yes;" +
    "TrustServerCertificate=Yes;";

odbc.query(conn, "SELECT GETDATE() AS CurrentDate", (err: any, rows: any) => {
    if (err) {
        console.error(err);
    } else {
        console.log(rows);
    }
});
