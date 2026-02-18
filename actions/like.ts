'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function toggleLike(postId: string, userId: string) {
  const supabase = await createClient()
  
  // Check if like exists
  const { data: existingLike } = await supabase
    .from('likes')
    .select()
    .eq('post_id', postId)
    .eq('user_id', userId)
    .single()

  if (existingLike) {
    await supabase
      .from('likes')
      .delete()
      .eq('post_id', postId)
      .eq('user_id', userId)
  } else {
    await supabase
      .from('likes')
      .insert({
        post_id: postId,
        user_id: userId,
      })
  }

  revalidatePath('/')
}
