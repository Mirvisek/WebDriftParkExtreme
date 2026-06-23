import { NextResponse } from 'next/server'
import { setSetting } from '@/db/settings'
import { cookies } from 'next/headers'

async function checkAdminAuth() {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin_session')
  const expectedPassword = process.env.ADMIN_PASSWORD || 'admin2026'
  return session?.value === expectedPassword
}

export async function POST(req: Request) {
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    return NextResponse.json({ error: 'Brak autoryzacji administratora.' }, { status: 401 })
  }

  try {
    const { 
      aboutTitle, 
      aboutDescription, 
      openingHours, 
      pricingList,
      heroBadge,
      heroHeadline,
      heroSubheadline,
      contactPhone,
      contactEmail,
      contactAddress,
      socialFacebook,
      socialInstagram,
      socialTikTok,
      voucherExpiryMonths,
      voucherEmailSubject,
      voucherEmailBody,
      heroBgMode,
      heroBgImages,
      heroBgVideo,
      aboutPageHeroTitle,
      aboutPageHeroDesc,
      groupPageHeroTitle,
      groupPageHeroDesc,
      birthdayPageHeroTitle,
      birthdayPageHeroDesc,
      galleryImages
    } = await req.json()

    if (aboutTitle !== undefined) await setSetting('about_title', aboutTitle)
    if (aboutDescription !== undefined) await setSetting('about_description', aboutDescription)
    if (openingHours !== undefined) await setSetting('opening_hours_json', JSON.stringify(openingHours))
    if (pricingList !== undefined) await setSetting('pricing_packages_json', JSON.stringify(pricingList))
    
    if (heroBadge !== undefined) await setSetting('hero_badge', heroBadge)
    if (heroHeadline !== undefined) await setSetting('hero_headline', heroHeadline)
    if (heroSubheadline !== undefined) await setSetting('hero_subheadline', heroSubheadline)
    
    if (contactPhone !== undefined) await setSetting('contact_phone', contactPhone)
    if (contactEmail !== undefined) await setSetting('contact_email', contactEmail)
    if (contactAddress !== undefined) await setSetting('contact_address', contactAddress)
    
    if (socialFacebook !== undefined) await setSetting('social_facebook', socialFacebook)
    if (socialInstagram !== undefined) await setSetting('social_instagram', socialInstagram)
    if (socialTikTok !== undefined) await setSetting('social_tiktok', socialTikTok)
    
    if (voucherExpiryMonths !== undefined) await setSetting('voucher_expiry_months', voucherExpiryMonths)
    if (voucherEmailSubject !== undefined) await setSetting('voucher_email_subject', voucherEmailSubject)
    if (voucherEmailBody !== undefined) await setSetting('voucher_email_body', voucherEmailBody)
    
    if (heroBgMode !== undefined) await setSetting('hero_bg_mode', heroBgMode)
    if (heroBgImages !== undefined) await setSetting('hero_bg_images', heroBgImages)
    if (heroBgVideo !== undefined) await setSetting('hero_bg_video', heroBgVideo)

    if (aboutPageHeroTitle !== undefined) await setSetting('about_page_hero_title', aboutPageHeroTitle)
    if (aboutPageHeroDesc !== undefined) await setSetting('about_page_hero_desc', aboutPageHeroDesc)
    if (groupPageHeroTitle !== undefined) await setSetting('group_page_hero_title', groupPageHeroTitle)
    if (groupPageHeroDesc !== undefined) await setSetting('group_page_hero_desc', groupPageHeroDesc)
    if (birthdayPageHeroTitle !== undefined) await setSetting('birthday_page_hero_title', birthdayPageHeroTitle)
    if (birthdayPageHeroDesc !== undefined) await setSetting('birthday_page_hero_desc', birthdayPageHeroDesc)
    if (galleryImages !== undefined) await setSetting('gallery_images_json', galleryImages)

    console.log('Zaktualizowano konfigurację serwisu w bazie MariaDB.')
    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('Błąd podczas aktualizacji treści admina:', err)
    return NextResponse.json({ error: err.message || 'Błąd serwera.' }, { status: 500 })
  }
}
