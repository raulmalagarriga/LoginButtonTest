"use client"

import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

declare global {
  interface Window {
    google: any
    handleCredentialResponse: (response: any) => void
  }
}

export default function HomePage() {
  useEffect(() => {
    // Load Google Sign-In script
    const script = document.createElement("script")
    script.src = "https://accounts.google.com/gsi/client"
    script.async = true
    script.defer = true
    document.head.appendChild(script)

    // Define the callback function globally
    window.handleCredentialResponse = async (response: any) => {
      console.log("ID_TOKEN", response.credential)
      try {
        const resp = await fetch("http://localhost:3001/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: response.credential }),
        })
        const data = await resp.json()
        console.log("SERVER_RESPONSE", data)

        // Handle successful login here
        if (resp.ok) {
          alert("Login successful! Check console for details.")
        } else {
          alert("Login failed: " + data.message)
        }
      } catch (err) {
        console.error("Error:", err)
        alert("Network error occurred")
      }
    }

    // Initialize Google Sign-In when script loads
    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: "762328341831-u3smjvgjt5p257brj6tohs2iftmvecnm.apps.googleusercontent.com",
          callback: window.handleCredentialResponse,
          auto_select: true,
        })

        // Render the button
        window.google.accounts.id.renderButton(document.getElementById("google-signin-button"), {
          type: "standard",
          size: "large",
          theme: "outline",
          text: "sign_in_with",
          shape: "rectangular",
          logo_alignment: "left",
        })
      }
    }

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Welcome</CardTitle>
          <CardDescription>Sign in with your Google account to continue</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div id="google-signin-button" className="flex justify-center"></div>

          <div className="text-center text-sm text-muted-foreground">
            <p>API Endpoint: http://localhost:3000/auth/google</p>
            <p className="mt-2">Check browser console for response details</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
