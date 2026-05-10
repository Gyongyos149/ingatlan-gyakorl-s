import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Kategoria) {
    await db.Kategoria.bulkCreate([
      { id: "1", name: "Ház" },
      { id: "2", name: "Lakás" },
      { id: "3", name: "Építési telek" },
      { id: "4", name: "Garázs" },
      { id: "5", name: "Mezőgazdasági terület" },
      { id: "6", name: "Ipari ingatlan" },
    ]);
  }else {
    await QueryInterface.bulkInsert('kategoriak', [
       
    ]);
  }
}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('kategoriak');
}

export { up, down }
