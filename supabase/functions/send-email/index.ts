import { serve } from 'https://deno.land/x/[email protected]/http/server.ts'
import { SmtpClient } from 'https://deno.land/x/[email protected]/mod.ts'

interface EmailRequest {
  name: string
  email: string
  message: string
}

serve(async (req) => {
  // CORS headers
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    })
  }

  try {
    const { name, email, message } = await req.json() as EmailRequest

    // Validate input
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Initialize SMTP client
    const client = new SmtpClient()

    await client.connectTLS({
      hostname: Deno.env.get('SMTP_HOST') || '',
      port: parseInt(Deno.env.get('SMTP_PORT') || '587'),
      username: Deno.env.get('SMTP_USER') || '',
      password: Deno.env.get('SMTP_PASS') || '',
    })

    // Send email
    await client.send({
      from: Deno.env.get('SMTP_FROM') || '',
      to: Deno.env.get('SMTP_FROM') || '',
      subject: `Portfolio Contact: Message from ${name}`,
      content: `
        Name: ${name}
        Email: ${email}
        Message: ${message}
      `,
    })

    await client.close()

    // Also store in database
    const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2')
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
    )

    await supabase.from('messages').insert({
      name,
      email,
      message,
    })

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})
