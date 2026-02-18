'use client'

import { createPost } from '@/actions/post'
import { useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function CreatePost() {
  const formRef = useRef<HTMLFormElement>(null)
  const router = useRouter()

  return (
    <div className="bg-white p-4 border-b border-gray-100">
      <div className="flex space-x-4">
        <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0" />
        <form
          action={async (formData) => {
            await createPost(formData)
            formRef.current?.reset()
            router.refresh()
          }}
          ref={formRef}
          className="flex-1 space-y-4"
        >
          <textarea
            name="content"
            className="w-full text-xl placeholder-gray-500 bg-transparent text-gray-900 border-none focus:ring-0 resize-none outline-none mt-2"
            placeholder="What is happening?!"
            rows={2}
            required
          />
          <div className="flex justify-between items-center border-t border-gray-100 pt-3">
            <div className="flex space-x-2 text-blue-400">
              {/* Add icons here later if needed */}
            </div>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-500 text-white font-bold rounded-full hover:bg-blue-600 transition duration-200 disabled:opacity-50"
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
