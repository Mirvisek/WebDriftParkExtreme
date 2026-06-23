import { db } from '@/db'
import { vouchers } from '@/db/schema'
import PDFDocument from 'pdfkit'
import QRCode from 'qrcode'
import nodemailer from 'nodemailer'
import { getSetting } from '@/db/settings'

// Generates code in format DPE-XXXX-XXXX
export function generateVoucherCode(): string {
  const rand = () => Math.random().toString(36).substring(2, 6).toUpperCase()
  return `DPE-${rand()}-${rand()}`
}

// Generates PDF Voucher in-memory
export async function generateVoucherPdf(voucherData: {
  code: string
  serviceName: string
  amount: number
  buyerName: string
  recipientName?: string
  message?: string
  expiryDate: Date
}): Promise<Buffer> {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 40 })
      const chunks: Buffer[] = []
      
      doc.on('data', (chunk) => chunks.push(chunk))
      doc.on('end', () => resolve(Buffer.concat(chunks)))
      
      // Generate QR Code data URL (encodes the code itself for verification)
      const qrDataUrl = await QRCode.toDataURL(voucherData.code, { margin: 1, width: 150 })
      const base64Data = qrDataUrl.replace(/^data:image\/png;base64,/, '')
      const qrBuffer = Buffer.from(base64Data, 'base64')
      
      // PDF Design
      doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40).lineWidth(3).stroke('#ffcc00')
      
      // Header
      doc.fillColor('#111111').font('Helvetica-Bold').fontSize(26).text('DRIFT PARK EXTREME', 40, 50, { align: 'center' })
      doc.fontSize(10).fillColor('#666666').font('Helvetica-Bold').text('VOUCHER UPOMINKOWY ONLINE', { align: 'center' })
      
      doc.moveDown(2)
      
      // Yellow divider line
      doc.moveTo(40, doc.y).lineTo(doc.page.width - 40, doc.y).strokeColor('#ffcc00').lineWidth(2).stroke()
      
      doc.moveDown(2.5)
      
      // Left side: Voucher content
      const currentY = doc.y
      
      doc.fillColor('#666666').font('Helvetica').fontSize(11).text('TYP USŁUGI / PAKIETU:', 45, currentY)
      doc.fillColor('#ff4500').font('Helvetica-Bold').fontSize(20).text(voucherData.serviceName.toUpperCase(), 45, currentY + 18)
      
      doc.moveDown(1.5)
      
      doc.fillColor('#666666').font('Helvetica').fontSize(10).text('WARTOŚĆ:', 45, doc.y)
      doc.fillColor('#111111').font('Helvetica-Bold').fontSize(16).text(`${voucherData.amount} PLN`, 45, doc.y + 14)
      
      doc.moveDown(1.5)
      
      doc.fillColor('#666666').font('Helvetica').fontSize(10).text('DLA KOGO / NABYWCA:', 45, doc.y)
      const recipientText = voucherData.recipientName 
        ? `${voucherData.recipientName} (Nabywca: ${voucherData.buyerName})`
        : voucherData.buyerName
      doc.fillColor('#111111').font('Helvetica-Bold').fontSize(12).text(recipientText, 45, doc.y + 14)
      
      if (voucherData.message) {
        doc.moveDown(1.5)
        doc.fillColor('#666666').font('Helvetica').fontSize(9).text('DEDYKACJA:', 45, doc.y)
        doc.fillColor('#333333').font('Helvetica-Oblique').fontSize(11).text(`"${voucherData.message}"`, 45, doc.y + 14, { width: doc.page.width - 280 })
      }
      
      doc.moveDown(2.5)
      doc.fillColor('#111111').font('Helvetica-Bold').fontSize(14).text(`KOD VOUCHERA: ${voucherData.code}`, 45, doc.y)
      doc.fillColor('#666666').font('Helvetica').fontSize(10).text(`Ważny do: ${voucherData.expiryDate.toLocaleDateString('pl-PL')}`, 45, doc.y + 16)
      
      // Right side: QR code insertion
      doc.image(qrBuffer, doc.page.width - 200, currentY, { width: 155 })
      
      // Fetch dynamic details for bottom footer
      const phone = await getSetting('contact_phone', '+48 123 456 789')
      const address = await getSetting('contact_address', 'ul. Wyścigowa 99, Warszawa')
      const expiryMonths = await getSetting('voucher_expiry_months', '12')

      // Bottom footer text
      doc.fontSize(8.5).fillColor('#888888').font('Helvetica').text(
        `Instrukcja realizacji: 1. Skontaktuj się z nami telefonicznie (${phone}) w celu rezerwacji terminu jazdy. 2. Pokaż ten voucher (na telefonie lub wydrukowany) obsłudze przy wjeździe na tor. 3. Voucher jest jednorazowy i ważny przez ${expiryMonths} miesięcy od daty zakupu. Tor Drift Park: ${address}.`,
        40,
        doc.page.height - 90,
        { width: doc.page.width - 80, align: 'center', lineGap: 2 }
      )
      
      doc.end()
    } catch (err) {
      reject(err)
    }
  })
}

// Mail transporter helper (uses Ethereal test mailer if SMTP is not provided)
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
  console.log('--- UTWORZONO TESTOWE KONTO ETHEREAL EMAIL ---')
  console.log(`User: ${testAccount.user}`)
  console.log(`Pass: ${testAccount.pass}`)
  console.log('----------------------------------------------')
  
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

// Core service to process a successful purchase
export async function processVoucherPurchase(data: {
  packageId: string
  packageName: string
  price: number
  buyerName: string
  buyerEmail: string
  recipientName?: string
  message?: string
}) {
  // 1. Generate code and expiration dates
  const code = generateVoucherCode()
  const purchaseDate = new Date()
  
  // Fetch custom expiry months
  const expiryMonthsStr = await getSetting('voucher_expiry_months', '12')
  const expiryMonths = parseInt(expiryMonthsStr, 10) || 12
  const expiryDate = new Date()
  expiryDate.setMonth(expiryDate.getMonth() + expiryMonths)

  // 2. Save in database using Drizzle
  await db.insert(vouchers).values({
    code,
    serviceType: data.packageId,
    amount: data.price.toString(), // decimal stored as string in Drizzle
    buyerName: data.buyerName,
    buyerEmail: data.buyerEmail,
    recipientName: data.recipientName || '',
    message: data.message || '',
    isRealized: false,
    purchaseDate,
    expiryDate,
  })

  console.log(`Zapisano voucher w bazie MariaDB. Kod: ${code}`)

  // 3. Generate PDF
  const pdfBuffer = await generateVoucherPdf({
    code,
    serviceName: data.packageName,
    amount: data.price,
    buyerName: data.buyerName,
    recipientName: data.recipientName,
    message: data.message,
    expiryDate,
  })

  // Fetch dynamic email template and contact details
  const phone = await getSetting('contact_phone', '+48 123 456 789')
  
  const defaultSubject = `Twój Voucher Drift Park Extreme: {packageName}`
  const defaultBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ffcc00; background-color: #ffffff;">
      <h2 style="color: #111111; border-bottom: 2px solid #ffcc00; padding-bottom: 10px;">Dziękujemy za zakup, {buyerName}!</h2>
      <p>Płatność za voucher została pomyślnie zaksięgowana.</p>
      <p>W załączniku tej wiadomości znajdziesz Twój gotowy do wydruku voucher w formacie PDF na usługę: <strong>{packageName}</strong>.</p>
      <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #ff4500; margin: 20px 0;">
        <h4 style="margin: 0 0 5px 0; color: #111111;">Dane Twojego Vouchera:</h4>
        <ul style="margin: 0; padding-left: 20px; font-size: 14px;">
          <li><strong>Usługa:</strong> {packageName}</li>
          <li><strong>Unikalny Kod:</strong> {code}</li>
          <li><strong>Ważność do:</strong> {expiryDate}</li>
        </ul>
      </div>
      <p>Aby zrealizować voucher, prosimy o kontakt telefoniczny pod numerem <strong>{phone}</strong> w celu rezerwacji wolnego terminu jazdy na torze.</p>
      <p style="font-size: 12px; color: #888888;">Do zobaczenia na torze!<br/>Zespół Drift Park Extreme</p>
    </div>
  `

  const templateSubject = await getSetting('voucher_email_subject', defaultSubject)
  const templateBody = await getSetting('voucher_email_body', defaultBody)

  // Helper function to replace template placeholders
  const formattedExpiryDate = expiryDate.toLocaleDateString('pl-PL')
  const replacePlaceholders = (text: string) => {
    return text
      .replace(/{buyerName}/g, data.buyerName)
      .replace(/{packageName}/g, data.packageName)
      .replace(/{code}/g, code)
      .replace(/{expiryDate}/g, formattedExpiryDate)
      .replace(/{phone}/g, phone)
  }

  const emailSubject = replacePlaceholders(templateSubject)
  const emailHtml = replacePlaceholders(templateBody)

  // 4. Send Email
  const transporter = await getMailTransporter()
  const mailOptions = {
    from: process.env.SMTP_FROM || 'Drift Park Extreme <no-reply@driftparkextreme.pl>',
    to: data.buyerEmail,
    subject: emailSubject,
    html: emailHtml,
    attachments: [
      {
        filename: `Voucher_${code}.pdf`,
        content: pdfBuffer,
        contentType: 'application/pdf',
      },
    ],
  }

  const info = await transporter.sendMail(mailOptions)
  console.log(`E-mail wysłany pomyślnie do ${data.buyerEmail}! MessageID: ${info.messageId}`)
  
  const previewUrl = nodemailer.getTestMessageUrl(info)
  if (previewUrl) {
    console.log(`--- PREVIEW ETHEREAL EMAIL: ${previewUrl} ---`)
    return { code, previewUrl }
  }

  return { code }
}
