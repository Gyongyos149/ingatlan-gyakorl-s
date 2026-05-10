import db from '../../app/models/modrels.js';

import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import { fileURLToPath } from 'url';

// __dirname pótlása ES moduloknál
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Beolvassa a CSV-t és visszaadja a mappelt objektumok tömbjét
 */
async function getParsedData(filePath) {
  const results = [];
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        results.push({
          id: parseInt(row.id),
          categoryId: parseInt(row.kategoria),
          description: row.leiras,
          listingDate: new Date(row.hirdetesDatuma),
          isFreeOfDebt: row.tehermentes === '1' || row.tehermentes === 'true',
          price: parseFloat(row.ar),
          imageUrl: row.kepUrl,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      })
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
}

async function up({context: QueryInterface}) {
  if(db.Ingatlan) {
    const csvPath = path.join(__dirname, 'ingatlanok.csv');
    console.log(`📂 Beolvasás: ${csvPath}`);
    // Meghívjuk a kiszervezett függvényt
    const data = await getParsedData(csvPath);
    console.log(`✅ ${data.length} ingatlan adat készen áll a beszúrásra!`);  
    console.log(data);
    await db.Ingatlan.bulkCreate(data);
  }else {
    console.log("bulkInsert ingatlanok.csv alapján");
    await QueryInterface.bulkInsert('ingatlanok', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('ingatlanok');
}

export { up, down }
