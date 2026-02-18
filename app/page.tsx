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
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-[600px] mx-auto border-x border-gray-800 min-h-screen">
        <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800 px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold">Home</h1>
          <form action="/auth/signout" method="post">
            <button className="text-sm font-bold text-gray-400 hover:text-white transition">
              Log out
            </button>
          </form>
        </header>

        <div className="border-b border-gray-800">
           <CreatePost /> 
        </div>

        <div>
          {posts?.map((post) => (
            <div
              key={post.id}
              className="flex space-x-4 p-4 border-b border-gray-800 hover:bg-white/5 transition duration-200 cursor-pointer"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-lg">
                  {post.profiles?.avatar_url || '👤'}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 text-gray-500 text-sm">
                  <span className="font-bold text-white truncate">
                    {post.profiles?.username || 'user'}
                  </span>
                  <span className="truncate">@{post.profiles?.username || 'user'}</span>
                  <span>·</span>
                  <span>{new Date(post.created_at).toLocaleDateString()}</span>
                </div>
                
                <p className="text-white mt-1 whitespace-pre-wrap leading-normal">
                  {post.content}
                </p>

                <div className="flex justify-between mt-3 text-gray-500 max-w-md">
                   {/* Comments icon placeholder */}
                   <div className="group flex items-center space-x-2 hover:text-blue-400 transition">
                      <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                        💬
                      </div>
                      <span className="text-xs">0</span>
                   </div>
                   {/* Retweet icon placeholder */}
                   <div className="group flex items-center space-x-2 hover:text-green-400 transition">
                      <div className="p-2 rounded-full group-hover:bg-green-500/10">
                        RP
                      </div>
                      <span className="text-xs">0</span>
                   </div>

                   <LikeButton 
                    postId={post.id} 
                    initialLikes={post.likes?.length || 0}
                    initialLiked={post.likes?.some((like: any) => like.user_id === user.id) || false}
                    userId={user.id}
                  />

                   {/* Share icon placeholder */}
                   <div className="group flex items-center space-x-2 hover:text-blue-400 transition">
                      <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                        Share
                      </div>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
