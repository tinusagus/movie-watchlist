import jwt from 'jsonwebtoken'
import { prisma } from '../config/db'

const authMiddleware = async(req, res)
