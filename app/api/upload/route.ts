import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
)

export async function POST(req: Request) {
  const form = await req.formData()
  const file = form.get('file') as File
  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 })

  const bytes = Buffer.from(await file.arrayBuffer())
  const path = `media/${Date.now()}-${file.name}`
  const { data, error } = await supabase.storage.from('media').upload(path, bytes, { contentType: file.type })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const { data: pub } = supabase.storage.from('media').getPublicUrl(path)
  return NextResponse.json({ path: data?.path, url: pub.publicUrl })
}
