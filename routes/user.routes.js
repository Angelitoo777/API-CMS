import { UserController } from '../controllers/users.controller.js'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { isAdmin } from '../middlewares/admin.middleware.js'
import { Router } from 'express'

export const routesOfUsers = Router()

routesOfUsers.get('/users', authMiddleware, isAdmin, UserController.getAllUsers)

routesOfUsers.post('/register', UserController.registerUser)
routesOfUsers.post('/login', UserController.loginUser)
