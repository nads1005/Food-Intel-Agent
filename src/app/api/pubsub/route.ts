import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { topic, payload } = body

    if (!topic || !payload) {
      return NextResponse.json({ error: 'Missing topic or payload' }, { status: 400 })
    }

    // Simulate processing
    console.log(`[API PubSub] Received event for ${topic}:`, payload)

    return NextResponse.json({ 
      success: true, 
      message: 'Event published successfully',
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}