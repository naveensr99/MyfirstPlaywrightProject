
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



export async function getItemNumber(): Promise<string> {
 let pool: Awaited<ReturnType<typeof sql.connect>> | undefined;
 try {
   pool = await sql.connect(config);
   const result = await pool
     .request()
     .query("SELECT top 1 item_number from t_stored_item where wh_id='US21'");
   const itemNumber = result.recordset[0]?.item_number;
   if (itemNumber === undefined || itemNumber === null || itemNumber === '') {
     throw new Error("No item_number found for warehouse 'US21'");
   }
   return String(itemNumber);
 } finally {
   if (pool) {
     await pool.close();
   }
 }
}

async function testConnection() {
 try {
   const itemNumber = await getItemNumber();
   console.log('✅ Database Connected Successfully');
   console.log([{ item_number: itemNumber }]);
 } catch (error) {
   console.error('❌ Database Connection Failed');
   console.error(error);
   process.exitCode = 1;
 }
}

if (require.main === module) {
 void testConnection();
}