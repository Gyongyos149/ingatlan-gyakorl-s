import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import IngatlanokController from '../controllers/ingatlanokController.js';
import KategoriaController from '../controllers/kategoriaController.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)
router.delete('/users/:id', [verifyToken], UserController.destroy)

router.get('/ingatlanoks', IngatlanokController.index);
router.get('/ingatlanoks/:id', IngatlanokController.show);
router.post('/ingatlanoks', IngatlanokController.store);
router.put('/ingatlanoks/:id', IngatlanokController.update);
router.delete('/ingatlanoks/:id', IngatlanokController.destroy);

router.get('/kategorias', KategoriaController.index);
router.get('/kategorias/:id', KategoriaController.show);
router.post('/kategorias', KategoriaController.store);
router.put('/kategorias/:id', KategoriaController.update);
router.delete('/kategorias/:id', KategoriaController.destroy);

export default router
