import { NextResponse } from 'next/server'

// This is a placeholder API route file
// Since this is a client-side quiz app, we don't need complex backend endpoints
// All quiz logic is handled on the frontend with localStorage for progress saving

export async function GET(request) {
  const { pathname } = new URL(request.url)
  
  // Health check endpoint
  if (pathname === '/api/health') {
    return NextResponse.json({ 
      status: 'healthy',
      message: 'Quiz API is running',
      timestamp: new Date().toISOString()
    })
  }

  // Quiz statistics endpoint (could be expanded for analytics)
  if (pathname === '/api/stats') {
    return NextResponse.json({
      message: 'Quiz statistics',
      totalQuestions: {
        easy: 50,
        intermediate: 75,
        advanced: 120
      },
      timeLimits: {
        easy: '50 minutes',
        intermediate: '112.5 minutes', 
        advanced: '240 minutes'
      }
    })
  }

  return NextResponse.json({ 
    error: 'Endpoint not found',
    availableEndpoints: ['/api/health', '/api/stats']
  }, { status: 404 })
}

export async function POST(request) {
  // Future endpoint for saving quiz results to database
  const body = await request.json()
  
  return NextResponse.json({ 
    message: 'Quiz result received',
    data: body,
    saved: false,
    note: 'Database integration not implemented yet'
  })
}

export async function PUT(request) {
  return NextResponse.json({ 
    message: 'PUT method not implemented' 
  }, { status: 405 })
}

export async function DELETE(request) {
  return NextResponse.json({ 
    message: 'DELETE method not implemented' 
  }, { status: 405 })
}