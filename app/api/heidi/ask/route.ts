import { NextRequest, NextResponse } from 'next/server'

/**
 * API Route: /api/heidi/ask
 * 
 * This route handles chat requests from the patient and integrates with Heidi's AI.
 * 
 * In production, this would:
 * 1. Call getHeidiJwt() to authenticate with Heidi's API
 * 2. Create or attach to a Heidi session
 * 3. Send patient context (appointments, medications, language preferences)
 * 4. Call Heidi's "Ask Heidi" endpoint for conversational AI responses
 * 5. Return structured, multilingual explanations
 * 
 * For now, this returns mock responses to demonstrate the UI flow.
 */

export async function POST(request: NextRequest) {
  try {
    const { message, patientContext } = await request.json()

    console.log('[v0] Received chat request:', { message, patientContext })

    // TODO: In production, call Heidi API here
    // const jwt = await getHeidiJwt(patientContext.email, patientContext.id)
    // const heidiResponse = await askHeidi(message, jwt, patientContext)

    // Mock response based on common questions
    const lowerMessage = message.toLowerCase()
    let reply = ''

    if (lowerMessage.includes('appointment') && lowerMessage.includes('expect')) {
      reply = "Your cardiology follow-up is a routine check to make sure your heart and blood pressure are doing well. The doctor will likely check your blood pressure, listen to your heart, and ask how you've been feeling. It's a good time to mention any symptoms or concerns you've noticed. The visit usually takes about 20-30 minutes."
    } else if (lowerMessage.includes('lisinopril')) {
      reply = "Lisinopril is a medication that helps manage blood pressure. It works by relaxing your blood vessels, which makes it easier for your heart to pump blood. This can help prevent serious problems like heart attacks and strokes. It's usually taken once a day, and you may not feel any different, but it's working to protect your heart health."
    } else if (lowerMessage.includes('aspirin')) {
      reply = "Aspirin at this low dose (81mg, sometimes called 'baby aspirin') helps prevent blood clots from forming. Think of it as making your blood flow more smoothly. This can reduce the risk of heart attacks and strokes. It's generally safe when taken as prescribed, but always check with your doctor before stopping it."
    } else if (lowerMessage.includes('bring')) {
      reply = "For your next appointment, it's helpful to bring: 1) A list of all your current medications (or the bottles themselves), 2) Any questions you want to ask written down, 3) Your insurance card and ID, 4) A list of any symptoms or changes you've noticed. Don't worry if you forget something - the doctor will work with whatever information you have!"
    } else if (lowerMessage.includes('questions')) {
      reply = "Here are some helpful questions you could ask your doctor: 1) How is my condition doing? 2) Are there any changes I should make to my lifestyle? 3) What should I watch out for or be concerned about? 4) Are my current medications working well? 5) When should I schedule my next visit? Remember, no question is too small - your doctor wants to help you understand your health!"
    } else if (lowerMessage.includes('medication') || lowerMessage.includes('take')) {
      reply = "Based on your current medications, you should take Lisinopril and Aspirin in the morning, and Vitamin D3 in the afternoon. It's best to take them at the same time each day to build a routine. Taking Lisinopril in the morning helps it work throughout the day. If you miss a dose, take it as soon as you remember, unless it's almost time for your next dose."
    } else {
      reply = "That's a great question! I'd recommend discussing this with your healthcare provider at your next appointment, as they can give you personalized advice based on your complete medical history. In the meantime, is there anything about your upcoming appointments or current medications I can help explain?"
    }

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('[v0] Error in /api/heidi/ask:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
