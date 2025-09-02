import { NextRequest, NextResponse } from 'next/server'

// Demo API endpoint showing secure token-based data fetching
export async function GET(request: NextRequest) {
  try {
    // Check for Authorization header
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized - Missing or invalid token' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7) // Remove 'Bearer ' prefix

    // In a real app, you would verify the JWT token here
    // For demo purposes, we'll simulate a successful response
    
    // Demo profile data (in production, fetch from database)
    const profileData = {
      id: 'demo-user-id',
      name: 'Nikhil Thomas',
      email: 'nikhil@example.com',
      phone: '+1 (555) 123-4567',
      company: 'NikZ Technologies',
      position: 'Software Engineer',
      address: '123 Tech Street, Silicon Valley, CA',
      linkedin: 'https://linkedin.com/in/nikhilthomas',
      website: 'https://nikhilthomas.dev',
      photo: '/api/avatar/demo-user',
      bio: 'Passionate software engineer focused on creating innovative digital solutions.',
      lastUpdated: new Date().toISOString(),
      profileViews: 127,
      qrScans: 43,
    }

    return NextResponse.json(profileData, {
      status: 200,
      headers: {
        'Cache-Control': 'private, max-age=300', // Cache for 5 minutes
      },
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    // Check for Authorization header
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized - Missing or invalid token' },
        { status: 401 }
      )
    }

    const profileData = await request.json()

    // Validate required fields
    if (!profileData.name || !profileData.email) {
      return NextResponse.json(
        { error: 'Name and email are required fields' },
        { status: 400 }
      )
    }

    // In a real app, you would:
    // 1. Verify the JWT token
    // 2. Extract user ID from token
    // 3. Update the user's profile in the database
    // 4. Handle validation and sanitization

    // For demo purposes, simulate successful update
    const updatedProfile = {
      ...profileData,
      lastUpdated: new Date().toISOString(),
    }

    return NextResponse.json(updatedProfile, {
      status: 200,
      headers: {
        'Cache-Control': 'no-cache',
      },
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
