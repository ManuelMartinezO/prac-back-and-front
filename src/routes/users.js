import { Router } from "express";
import {getUsers} from '../controllers/users.js';
import {getUserById} from '../controllers/users.js';
import {createUser} from '../controllers/users.js';
import {updateUser} from '../controllers/users.js';
import {deleteUser} from '../controllers/users.js';

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;