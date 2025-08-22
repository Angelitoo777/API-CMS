import { CmsPost } from '../models/associations.models.js'
import { validateCms } from '../validations/cms.validation.js'

export class CmsController {
  static async getAll (req, res) {
    try {
      const findCms = await CmsPost.findAll()

      return res.status(200).json(findCms)
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor')
    }
  }

  static async getById (req, res) {
    const { id } = req.params

    try {
      const findById = await CmsPost.findByPk(id)

      if (!findById) {
        return res.status(404).json({ message: 'No se encontro el post' })
      }

      return res.status(200).json(findById)
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor')
    }
  }

  static async createCms (req, res) {
    const validation = validateCms(req.body)

    if (!validation.success) {
      return res.status(422).json({
        message: 'Error de validacion',
        errors: validation.error.issues
      })
    }

    const { title, description } = validation.data

    const userId = req.user.id

    try {
      const newCms = await CmsPost.create({
        title,
        description,
        authorId: userId
      })

      return res.status(201).json(newCms)
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor')
    }
  }

  static async updateCms (req, res) {
    const { id } = req.params
    const validation = validateCms(req.body)

    if (!validation.success) {
      return res.status(422).json({
        message: 'Error de validacion',
        errors: validation.error.issues
      })
    }

    const { title, description } = validation.data

    const userId = req.user.id

    try {
      const updatePost = await CmsPost.findByPk(id)

      if (!updatePost) {
        return res.status(404).json({ message: 'Post no encontrado' })
      }

      if (updatePost.authorId !== userId) {
        return res.status(403).json({ message: 'No tienes permiso para modificar este post' })
      }

      updatePost.update({ title, description })

      return res.status(200).json(updatePost)
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor')
    }
  }

  static async deleteCms (req, res) {
    const { id } = req.params

    const userId = req.user.id

    try {
      const deletePost = await CmsPost.findByPk(id)

      if (!deletePost) {
        return res.status(404).json({ message: 'Post no encontrado' })
      }

      if (deletePost.authorId !== userId) {
        return res.status(403).json({ message: 'No tienes permiso para modificar este post' })
      }

      deletePost.destroy()

      return res.status(204).json(deletePost)
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor')
    }
  }
}
