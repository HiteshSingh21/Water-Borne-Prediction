import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import User from '@/src/models/User'
import { connectToDatabase } from '@/src/lib/mongodb'

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()

    const { username, email, password } = await request.json()

    if (!username || !email || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] })
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 })
    }

    // Create new user (password hashing happens in pre-save hook)
    const user = new User({ username, email, password })
    await user.save()

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: '7d' })

    return NextResponse.json({
      message: 'User created successfully',
      token,
      user: { id: user._id, username: user.username, email: user.email },
    }, { status: 201 })
  } catch (err) {
    console.error('Signup error:', err)
    return NextResponse.json({ error: 'Signup failed', details: (err as Error).message }, { status: 500 })
  }
}