import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
)

export async function GET(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  const { code } = params

  const { data } = await supabase
    .from('ih_short_links')
    .select('id, url, clicks')
    .eq('code', code)
    .single()

  if (!data) {
    return NextResponse.redirect('https://hub.smartact.kr')
  }

  // Increment clicks (fire and forget)
  supabase
    .from('ih_short_links')
    .update({ clicks: (data.clicks || 0) + 1 })
    .eq('id', data.id)
    .then(() => {})

  return NextResponse.redirect(data.url, 307)
}
