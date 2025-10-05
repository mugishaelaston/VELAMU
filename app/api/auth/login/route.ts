import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST(request: NextRequest) {
  try {
    const { email, password, userType } = await request.json()

    // TODO: Replace with actual authentication logic
    // For demo purposes, we'll accept any email/password combination
    if (!email || !password || !userType) {
      return NextResponse.json({ error: "Email, password, and user type are required" }, { status: 400 })
    }

    // Simulate authentication check
    // In a real app, you would verify credentials against a database
    const isValidCredentials = email.includes("@") && password.length >= 6

    if (!isValidCredentials) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Create a simple token that includes the user type
    // In a real app, you would use JWT or similar
    const authToken = `auth_${userType}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Set the auth token as an HTTP-only cookie
    const cookieStore = cookies()
    cookieStore.set("auth_token", authToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })

    return NextResponse.json({
      success: true,
      user: {
        email,
        userType,
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
