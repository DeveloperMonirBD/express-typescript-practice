import { Router } from 'express';
import auth from '../../middleware/auth';
import { USER_ROLE } from '../../types';
import { userController } from './user.controller';

const router = Router();

// create users
router.post('/', userController.createUser);
router.get('/', auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user), userController.getAllUsers);
router.get(
    '/:id',
    auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user),
    userController.getSingleUser
);
router.put('/:id', auth(USER_ROLE.admin, USER_ROLE.user), userController.updateUser);
router.delete('/:id', userController.deleteUser);

export const userRoute = router;
