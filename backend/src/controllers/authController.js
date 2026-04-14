import bcrypt from 'bcryptjs'
import { prisma } from '../config/db.js'
import { generateToken } from '../utils/generateToken.js'

const register = async (req, res) => {
  const { name, email, password } = req.body

  // check if user exist
  const userExist = await prisma.user.findUnique({ where: { email: email } })

  if (userExist) {
    return res.status(400).json({ error: 'User already exists' })
  }

  // hash password
  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(password, salt)

  //   create user
  const user = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: hashedPassword,
    },
  })

  const token = generateToken(user.id, res)

  res.status(201).json({
    status: 'success',
    data: {
      user: {
        id: user.id,
        name: name,
        email: email,
      },
      token,
    },
  })
}

const login = async (req, res) => {
  const { email, password } = req.body

  const user = await prisma.user.findUnique({ where: { email: email } })

  if (!user) {
    return res.status(400).json({ error: 'Invalid credentials' })
  }

  //   verify password
  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    return res.status(400).json({ error: 'Invalid credentials' })
  }

  const token = generateToken(user.id, res)

  return res.status(200).json({
    status: 'success',
    data: {
      user: {
        id: user.id,
        email: email,
      },
      token,
    },
  })
}

const logout = async (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  })

  res.status(200).json({
    status: 'success',
    message: 'Logged out successfully',
  })
}

export { register, login, logout }
