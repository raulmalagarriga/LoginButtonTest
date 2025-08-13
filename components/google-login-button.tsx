"use client"

import { useEffect, useRef } from "react"

interface GoogleLoginButtonProps {
  clientId: string
  onSuccess: (response: any) => void
  onError?: (error: any) => void
  className?: string
}

declare global {
  interface Window {
    google: any
  }
}

export function GoogleLoginButton({ clientId, onSuccess, onError, className = "" }: GoogleLoginButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://accounts.google.com/gsi/client"
    script.async = true
    script.defer = true

    script.onload = () => {
      if (window.google && buttonRef.current) {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response: any) => {
            try {
              onSuccess(response)
            } catch (error) {
              onError?.(error)
            }
          },
        })

        window.google.accounts.id.renderButton(buttonRef.current, {
          type: "standard",
          size: "large",
          theme: "outline",
          text: "sign_in_with",
          shape: "rectangular",
          logo_alignment: "left",
        })
      }
    }

    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [clientId, onSuccess, onError])

  return <div ref={buttonRef} className={className} />
}
