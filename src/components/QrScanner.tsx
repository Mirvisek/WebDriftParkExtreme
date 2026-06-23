'use client'

import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { Camera, CameraOff, Loader2 } from 'lucide-react'

interface QrScannerProps {
  onScanSuccess: (code: string) => void
}

export default function QrScanner({ onScanSuccess }: QrScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [loading, setLoading] = useState(false)
  const html5QrcodeRef = useRef<Html5Qrcode | null>(null)

  const startScanning = async () => {
    setLoading(true)
    try {
      // Ensure any previous scanner instance is cleared
      if (html5QrcodeRef.current) {
        try {
          if (html5QrcodeRef.current.isScanning) {
            await html5QrcodeRef.current.stop()
          }
        } catch (e) {}
      }

      const html5QrCode = new Html5Qrcode('qr-reader-target')
      html5QrcodeRef.current = html5QrCode
      
      await html5QrCode.start(
        { facingMode: 'environment' }, // Use back camera on mobile
        { 
          fps: 10, 
          qrbox: (width, height) => {
            const size = Math.min(width, height) * 0.7
            return { width: size, height: size }
          }
        },
        (decodedText) => {
          onScanSuccess(decodedText)
          stopScanning()
        },
        () => {
          // Failure callback is triggered on every frame where no QR is detected
          // Quiet failure is normal here
        }
      )
      setIsScanning(true)
    } catch (err) {
      console.error('Nie udało się uruchomić kamery:', err)
      alert('Nie można uzyskać dostępu do kamery. Upewnij się, że przyznałeś uprawnienia w przeglądarce i nie jest ona używana przez inną aplikację.')
    } finally {
      setLoading(false)
    }
  }

  const stopScanning = async () => {
    if (html5QrcodeRef.current) {
      try {
        if (html5QrcodeRef.current.isScanning) {
          await html5QrcodeRef.current.stop()
        }
      } catch (err) {
        console.error('Error stopping QR scanner:', err)
      }
      setIsScanning(false)
    }
  }

  useEffect(() => {
    return () => {
      if (html5QrcodeRef.current) {
        try {
          if (html5QrcodeRef.current.isScanning) {
            html5QrcodeRef.current.stop().catch(console.error)
          }
        } catch (e) {}
      }
    }
  }, [])

  return (
    <div className="space-y-4">
      <div className="relative aspect-square w-full max-w-sm mx-auto bg-brand-black border-2 border-brand-gold/15 rounded-sm overflow-hidden flex items-center justify-center">
        {/* Dynamic scanning indicator */}
        {isScanning && (
          <div className="absolute inset-0 border border-brand-gold/50 pointer-events-none z-20">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-brand-gold"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-brand-gold"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-brand-gold"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-brand-gold"></div>
            <div className="h-0.5 w-full bg-brand-gold opacity-75 shadow-[0_0_8px_#ffd700] absolute top-1/2 left-0 animate-bounce"></div>
          </div>
        )}

        <div id="qr-reader-target" className="absolute inset-0 w-full h-full object-cover"></div>
        
        {!isScanning && (
          <div className="text-center z-10 p-6 space-y-4">
            <div className="bg-brand-dark border border-brand-gold/10 p-4 rounded-full w-fit mx-auto text-brand-gray">
              <Camera className="h-8 w-8" />
            </div>
            <p className="text-xs text-brand-gray max-w-[200px] mx-auto">
              Naciśnij przycisk poniżej, aby uruchomić skaner i skierować aparat na kod QR.
            </p>
            <button
              type="button"
              onClick={startScanning}
              disabled={loading}
              className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-display font-black uppercase text-xs tracking-wider px-6 py-3.5 rounded-sm transform -skew-x-12 transition-all hover:scale-105 shadow-glow-gold flex items-center gap-2 mx-auto cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Uruchamianie...
                </>
              ) : (
                <>
                  Uruchom Aparat <Camera className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        {isScanning && (
          <button
            type="button"
            onClick={stopScanning}
            className="absolute bottom-4 z-30 bg-brand-black border border-brand-gold hover:bg-brand-gold/15 text-brand-gold font-display font-black uppercase text-[10px] tracking-wider px-4 py-2.5 rounded-sm transform -skew-x-12 shadow-glow-gold/10 flex items-center gap-1.5 cursor-pointer"
          >
            Wyłącz Aparat <CameraOff className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}
