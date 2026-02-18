import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import CreatePost from '@/components/post/create-post'
import LikeButton from '@/components/post/like-button'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: posts } = await supabase
    .from('posts')
    .select(`
      *,
      profiles (username, avatar_url),
      likes (user_id)
    `)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">TimeLine</h1>
        <form action="/auth/signout" method="post">
          <button className="text-sm text-gray-500 hover:text-gray-700">
            ログアウト
          </button>
        </form>
      </div>

      <CreatePost />

      <div className="space-y-6 mt-8">
        {posts?.map((post) => (
          <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">
                {post.profiles?.avatar_url || '👤'}
              </div>
              <div>
                <p className="font-semibold text-gray-800">
                  {post.profiles?.username || '名無しさん'}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(post.created_at).toLocaleString()}
                </p>
              </div>
            </div>
            
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-4">
              {post.content}
            </p>

            <div className="flex items-center space-x-4 border-t pt-3">
              <LikeButton 
                postId={post.id} 
                initialLikes={post.likes?.length || 0}
                initialLiked={post.likes?.some((like: any) => like.user_id === user.id) || false}
                userId={user.id}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
