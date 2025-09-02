import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  // Generate a simple SVG avatar for demo purposes
  const userId = params.userId
  const initials = userId.substring(0, 2).toUpperCase()
  
  // Generate colors based on userId for consistency
  const colors = [
    '#667eea', '#764ba2', '#f093fb', '#f5576c',
    '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'
  ]
  const colorIndex = userId.charCodeAt(0) % colors.length
  const color = colors[colorIndex]
  
  const svg = `
    <svg width="160" height="160" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${color}AA;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="80" fill="url(#grad)"/>
      <text x="80" y="80" font-family="Inter, sans-serif" font-size="48" font-weight="600" 
            text-anchor="middle" dominant-baseline="central" fill="white">
        ${initials}
      </text>
    </svg>
  `.trim()

  return new NextResponse(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=86400', // Cache for 1 day
    },
  })
}
