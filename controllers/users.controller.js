import { Op } from 'sequelize'
import { User, Roles } from '../models/associations.models.js'
import { validateUser, validateLogin } from '../validations/user.validations.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET

export class UserController {
  static async getAllUsers (req, res) {
    try {
      const getUsers = await User.findAll({
        include: [{
          model: Roles,
          as: 'roles',
          attributes: ['roles'],
          through: { attributes: [] }
        }]
      })

      return res.status(200).json(getUsers)
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor')
    }
  }

  static async registerUser (req, res) {
    const validation = validateUser(req.body)

    if (!validation.success) {
      return res.status(422).json({
        message: 'Error de validacion',
        errors: validation.error.issues
      })
    }

    const { roles, username, email, password } = validation.data

    try {
      const userExisting = await User.findOne({ where: { [Op.or]: [{ username }, { email }] } })

      if (userExisting) {
        return res.status(409).json({ message: 'Usuario o correo electronico ya registrado' })
      }

      const hashedPassword = await bcrypt.hash(password, 10)

      const newUser = await User.create({ username, email, password: hashedPassword })

      const foundRoles = await Roles.findAll({ where: { id: roles } })
      await newUser.addRoles(foundRoles)

      const userWithRoles = await User.findByPk(newUser.id, {
        include: {
          model: Roles,
          as: 'roles'
        }
      })

      return res.status(201).json({
        username: userWithRoles.username,
        email: userWithRoles.email,
        message: 'Te has registrado exitosamente'
      })
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor')
    }
  }

  static async loginUser (req, res) {
    const validation = validateLogin(req.body)

    if (!validation.success) {
      return res.status(422).json({ message: 'Error de validacion.' })
    }

    const { username, password } = validation.data

    try {
      const user = await User.findOne({
        where: { username },
        include: [{
          model: Roles,
          as: 'roles',
          attributes: ['roles'],
          through: { attributes: [] }
        }]
      })

      if (!user) {
        return res.status(409).json({ message: 'Credenciales incorrectas.' })
      }

      const passwordMatch = await bcrypt.compare(password, user.password)

      if (!passwordMatch) {
        return res.status(409).json({ message: 'Credenciales incorrectas.' })
      }

      const userRoles = user.roles.map(role => role.roles)

      const token = jwt.sign({
        id: user.id,
        email: user.email,
        username: user.username,
        role: userRoles
      }, JWT_SECRET, { expiresIn: '1h' })

      return res
        .cookie('access_token', token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          maxAge: 3600000 // 1 hr
        })
        .status(200)
        .json({
          message: 'Te has logueado exitosamente.'
        })
    } catch (error) {
      console.log('error: ', error.message)
      return res.status(500).json('Error interno del servidor.')
    }
  }
}
