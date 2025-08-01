import express from 'express';
import { loginUser , RegisterUser} from '../controllers/userController.js';

const userRouter = express.Router();
userRouter.post('/login', loginUser);
userRouter.post('/register', RegisterUser);

export default userRouter;