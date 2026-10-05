
import sql from 'mssql/msnodesqlv8';
const config = {
 server: '10.73.0.250',
 database: 'AAD',
 options: {
   trustedConnection: true,
   trustServerCertificate: false,
   encrypt: false
 },
 driver: 'ODBC Driver 18 for SQL Server'
};



async function testConnection() {
 try {
   const pool = await sql.connect(config);
   console.log('✅ Database Connected Successfully');
   const result = await pool
     .request()
     .query('SELECT top 10 * from t_stored_item');
   console.log(result.recordset);
   await pool.close();
 } catch (error) {
   console.error('❌ Database Connection Failed');
   console.error(error);
 }
}
testConnection();