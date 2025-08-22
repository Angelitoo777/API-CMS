import { CmsController } from '../controllers/cms.controller.js'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { Router } from 'express'

export const routesOfCms = Router()

routesOfCms.get('/posts', CmsController.getAll)
routesOfCms.get('/posts/:id', CmsController.getById)

routesOfCms.post('/posts', authMiddleware, CmsController.createCms)
routesOfCms.patch('/posts/:id', authMiddleware, CmsController.updateCms)
routesOfCms.delete('/posts/:id', authMiddleware, CmsController.deleteCms)
