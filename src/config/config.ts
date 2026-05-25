import dotenv from 'dotenv'
dotenv.config()

export const PORT = process.env.PORT || 8000

export const Secret = String(process.env.SECRET)    