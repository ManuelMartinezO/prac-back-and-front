import { Router } from 'express';
import {getPosts} from '../controllers/posts.js';
import {getPostById} from '../controllers/posts.js';
import {getPostsByUserId} from '../controllers/posts.js';
import {createPost} from '../controllers/posts.js';
import {updatePost} from '../controllers/posts.js';
import {deletePost} from '../controllers/posts.js';

import verifyToken from '../middlewares/auth.js';
import checkRole from '../middlewares/role.js';

const router = Router();

router.get('/', verifyToken, checkRole(['admin']), getPosts);
router.get('/:id', getPostById);
router.get('/user/:id', getPostsByUserId);
router.post('/', createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

export default router;