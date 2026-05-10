import Ingatlanok from '../models/ingatlan.js';
import Kategoria from '../models/kategoria.js';

const IngatlanokController = {
    // GET /api/ingatlanoks
    index: async (req, res) => {
        try {
            const adatok = await Ingatlanok.findAll({
                include: {
                    model: Kategoria,
                    as: 'kategoria_besorolas', // Használd a modellben megadott 'as' nevet!
                    attributes: ['id', 'nev']
                }
            });

            // Adatok formázása az elvárt JSON struktúrára
            const valasz = adatok.map(i => {
                const t = i.get({ plain: true });
                return {
                    id: t.id,
                    kategoria: t.kategoria_besorolas.nev, // Ha csak a nevet kérik szövegként
                    // VAGY kategoria: t.kategoria_besorolas, // Ha a teljes objektumot (id + nev)
                    leiras: t.leiras,
                    hirdetesDatuma: t.hirdetesDatuma,
                    tehermentes: t.tehermentes,
                    ar: t.ar,
                    kepUrl: t.kepUrl
                };
            });

            res.status(200).json(valasz);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // További üres metódusok, hogy ne kapj hibát az importnál
    show: async (req, res) => { /* ... */ },
    store: async (req, res) => { 
        // Itt figyelj a 4. feladatra: ha nincs dátum a req.body-ban, 
        // a modell defaultValue-ja (NOW) automatikusan kitölti.
    },
    update: async (req, res) => { /* ... */ },
    destroy: async (req, res) => { /* ... */ }
};

export default IngatlanokController;
