'use client'

import { toggleLike } from '@/actions/like'
import { useOptimistic, startTransition } from 'react'
import { Heart } from 'lucide-react'

type LikeButtonProps = {
  postId: string
  initialLikes: number
  initialLiked: boolean
  userId: string
}

export default function LikeButton({ postId, initialLikes, initialLiked, userId }: LikeButtonProps) {
  const [optimisticState, addOptimisticState] = useOptimistic(
    { likes: initialLikes, liked: initialLiked },
    (state, newItem: { type: 'toggle' }) => {
      return {
        likes: state.liked ? state.likes - 1 : state.likes + 1,
        liked: !state.liked,
      }
    }
  )

  const handleLike = async () => {
    startTransition(() => {
      addOptimisticState({ type: 'toggle' })
    })
    await toggleLike(postId, userId)
  }

  return (
    <button
      onClick={handleLike}
      className={`group flex items-center space-x-2 transition-colors ${
        optimisticState.liked ? 'text-pink-600' : 'text-gray-500 hover:text-pink-600'
      }`}
    >
      <div className={`p-2 rounded-full group-hover:bg-pink-50/10 transition-colors`}>
        <Heart
          size={18}
          className={optimisticState.liked ? 'fill-current' : ''}
        />
      </div>
      <span className="text-sm tabular-nums">
        {optimisticState.likes > 0 && optimisticState.likes}
      </span>
    </button>
  )
}
