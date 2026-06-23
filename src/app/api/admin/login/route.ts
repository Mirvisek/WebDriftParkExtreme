import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST(req: Request) {
  try {
    const { password } = await req.json()
    const expectedPassword = process.env.ADMIN_PASSWORD || 'admin2026'

    if (password === expectedPassword) {
      const cookieStore = await cookies()
      
      // Set secure cookie valid for 7 days
      cookieStore.set('admin_session', password, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      })

      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: 'Niepoprawne hasło administratora.' }, { status: 401 })
  } catch (err: any) {
    console.error('Błąd logowania admina:', err)
    return NextResponse.json({ error: 'Błąd serwera.' }, { status: 500 })
  }
}
