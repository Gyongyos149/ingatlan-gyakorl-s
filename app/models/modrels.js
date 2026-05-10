import User from './user.js';
import sequelize from '../database/database.js'
import Ingatlan from './ingatlan.js';
import Kategoria from './kategoria.js';

const db = {};

/* Import your models and write here. 
For example User: */
db.User = User;
db.Ingatlan = Ingatlan;
db.Kategoria = Kategoria;

// await sequelize.sync({ alter: true })

/*
Write the relationships between the models here.
*/

export default db;
