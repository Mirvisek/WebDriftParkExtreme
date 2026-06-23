'use server'

import { db } from '@/db'
import { messages } from '@/db/schema'
import nodemailer from 'nodemailer'

async function getMailTransporter() {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  }

  // Create Ethereal test account automatically
  const testAccount = await nodemailer.createTestAccount()
  console.log('--- UTWORZONO TESTOWE KONTO ETHEREAL EMAIL DLA WIADOMOŚCI ---')
  console.log(`User: ${testAccount.user}`)
  console.log(`Pass: ${testAccount.pass}`)
  console.log('------------------------------------------------------------')
  
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  })
}

export async function submitContactForm(formData: {
  name: string
  email: string
  phone?: string
  eventType: string
  message: string
  eventDate?: string
  guestsCount?: number
}) {
  try {
    if (!formData.name || !formData.email || !formData.message) {
      return { success: false, error: 'Wypełnij wszystkie wymagane pola.' }
    }

    // 1. Save message in the database
    await db.insert(messages).values({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || '',
      eventType: formData.eventType,
      message: formData.message,
      eventDate: formData.eventDate || '',
      guestsCount: formData.guestsCount || null,
    })

    console.log(`Zapisano nową wiadomość w bazie MariaDB: ${formData.eventType} od ${formData.name}`)

    // 2. Send email notification
    try {
      const transporter = await getMailTransporter()
      const adminEmail = process.env.SMTP_FROM || 'Drift Park Extreme <no-reply@driftparkextreme.pl>'
      
      const subject = `Nowe zgłoszenie: ${formData.eventType.toUpperCase()} - ${formData.name}`
      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ffd700; background-color: #121212; color: #e0e0e0;">
          <h2 style="color: #ffd700; border-bottom: 2px solid #ffd700; padding-bottom: 10px; text-transform: uppercase;">
            Nowe Zgłoszenie: ${formData.eventType}
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0; color: #e0e0e0;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c; font-weight: bold; width: 150px;">Imię i Nazwisko:</td>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c;">${formData.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c; font-weight: bold;">E-mail:</td>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c;">${formData.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c; font-weight: bold;">Telefon:</td>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c;">${formData.phone || 'brak'}</td>
            </tr>
            ${formData.eventDate ? `
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c; font-weight: bold;">Data Wydarzenia:</td>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c;">${formData.eventDate}</td>
            </tr>` : ''}
            ${formData.guestsCount ? `
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c; font-weight: bold;">Liczba Gości:</td>
              <td style="padding: 8px; border-bottom: 1px solid #2c2c2c;">${formData.guestsCount} osób</td>
            </tr>` : ''}
          </table>
          <div style="background-color: #0a0a0a; padding: 15px; border-left: 4px solid #ffd700; margin: 20px 0; border-radius: 2px;">
            <h4 style="margin: 0 0 10px 0; color: #ffd700; text-transform: uppercase; font-size: 12px; tracking: 1px;">Treść wiadomości:</h4>
            <p style="margin: 0; line-height: 1.5; font-size: 14px; white-space: pre-wrap;">${formData.message}</p>
          </div>
          <p style="font-size: 11px; color: #888888; text-align: center; margin-top: 30px;">
            Wiadomość wygenerowana automatycznie przez system Drift Park Extreme.
          </p>
        </div>
      `

      const info = await transporter.sendMail({
        from: adminEmail,
        to: process.env.SMTP_USER || adminEmail,
        subject,
        html: htmlContent,
      })

      const previewUrl = nodemailer.getTestMessageUrl(info)
      if (previewUrl) {
        console.log(`--- PREVIEW ETHEREAL EMAIL: ${previewUrl} ---`)
      }
    } catch (mailErr) {
      console.error('Błąd podczas wysyłania e-maila kontaktowego:', mailErr)
    }

    return { success: true }
  } catch (err: any) {
    console.error('Błąd w Server Action submitContactForm:', err)
    return { success: false, error: 'Wystąpił błąd podczas wysyłania wiadomości.' }
  }
}
