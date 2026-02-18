'use client'

import { toggleLike } from '@/actions/like'
import { useOptimistic, startTransition } from 'react'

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
      className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors ${
        optimisticState.liked
          ? 'text-red-500 bg-red-50 hover:bg-red-100'
          : 'text-gray-500 hover:bg-gray-100'
      }`}
    >
      <span className="text-xl">{optimisticState.liked ? '❤️' : '🤍'}</span>
      <span className="font-medium">{optimisticState.likes}</span>
    </button>
  )
}
