import { NextResponse } from 'next/server'
import { db } from '@/db'
import { news } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { cookies } from 'next/headers'

async function checkAdminAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin_session')
  const expectedPassword = process.env.ADMIN_PASSWORD || 'admin2026'
  return session?.value === expectedPassword
}

// 1. Create a News Item
export async function POST(req: Request) {
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Brak autoryzacji.' }, { status: 401 })
  }

  try {
    const { title, content, isActive } = await req.json()

    if (!title || !content) {
      return NextResponse.json({ error: 'Tytuł i treść są wymagane.' }, { status: 400 })
    }

    await db.insert(news).values({
      title,
      content,
      isActive: isActive ?? true,
      publishDate: new Date(),
    })

    console.log(`Dodano nową promocję: ${title}`)
    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('Błąd dodawania newsa:', err)
    return NextResponse.json({ error: 'Błąd serwera.' }, { status: 500 })
  }
}

// 2. Delete a News Item
export async function DELETE(req: Request) {
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Brak autoryzacji.' }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(req.url)
    const idStr = searchParams.get('id')
    
    if (!idStr) {
      return NextResponse.json({ error: 'Brak ID wpisu do usunięcia.' }, { status: 400 })
    }

    const id = parseInt(idStr)
    await db.delete(news).where(eq(news.id, id))

    console.log(`Usunięto promocję o ID: ${id}`)
    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('Błąd usuwania newsa:', err)
    return NextResponse.json({ error: 'Błąd serwera.' }, { status: 500 })
  }
}
