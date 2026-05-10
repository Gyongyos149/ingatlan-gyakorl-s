const feltoltes = async () => {
    try {
        await sequelize.sync();

        if (await Kategoria.count() === 0) {
            await Kategoria.bulkCreate([
                { id: 1, nev: 'Ház' }, { id: 2, nev: 'Lakás' },
                { id: 3, nev: 'Építési telek' }, { id: 4, nev: 'Garázs' },
                { id: 5, nev: 'Mezőgazdasági terület' }, { id: 6, nev: 'Ipari ingatlan' }
            ]);
        }

        if (await Ingatlan.count() === 0 && fs.existsSync('./ingatlanok.csv')) {
            const tartalom = fs.readFileSync('./ingatlanok.csv', 'utf-8');
            const sorok = tartalom.split(/\r?\n/).slice(1); // Kezeli a Windows/Linux sorvégeket is

            const adatok = [];

            for (let sor of sorok) {
                const tisztaSor = sor.trim();
                if (!tisztaSor) continue;

                const d = tisztaSor.split(';');
                
                // CSAK akkor adjuk hozzá, ha van elég oszlop és a kategória szám
                if (d.length >= 5 && !isNaN(parseInt(d[0]))) {
                    adatok.push({
                        kategoria: parseInt(d[0]),
                        leiras: d[1] || "",
                        hirdetesDatuma: d[2] && d[2].trim() !== "" ? d[2] : null, 
                        tehermentes: d[3] === '1' || d[3]?.toLowerCase() === 'true',
                        ar: parseInt(d[4]) || 0,
                        kepUrl: d[5] ? d[5].trim() : null
                    });
                }
            }

            if (adatok.length > 0) {
                await Ingatlan.bulkCreate(adatok);
                console.log(`✅ ${adatok.length} ingatlan sikeresen importálva!`);
            } else {
                console.log('⚠️ Nem található érvényes adat a CSV-ben. Ellenőrizd a pontosvesszőket!');
            }
        }
    } catch (hiba) {
        console.error('❌ Hiba az inicializálás során:', hiba.message);
    }
};
