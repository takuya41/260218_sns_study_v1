'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const content = formData.get('content') as string
  const supabase = await createClient()

  if (!content) {
    return
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  await supabase.from('posts').insert({
    content,
    user_id: user.id,
  })

  revalidatePath('/')
  redirect('/')
}
