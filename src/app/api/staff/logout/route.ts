import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST(req: Request) {
  const cookieStore = await cookies()
  // Delete the session cookie by setting its maxAge to 0
  cookieStore.set('staff_session', '', { maxAge: 0, path: '/' })
  return NextResponse.json({ success: true })
}
