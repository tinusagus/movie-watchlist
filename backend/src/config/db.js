import 'dotenv/config'
import pg from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/index.js'

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: true,
})
const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV === 'development'
      ? ['query', 'error', 'warn']
      : ['error'],
})

const connectDB = async () => {
  try {
    await prisma.$connect()
    console.log('DB connected via Prisma')
  } catch (err) {
    console.log(`Db connection error: ${err.message}`)
    process.exit(1)
  }
}

const disconnectDB = async () => {
  await prisma.$disconnect()
}

export { prisma, connectDB, disconnectDB }
