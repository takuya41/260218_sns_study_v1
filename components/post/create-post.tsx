'use client'

import { createPost } from '@/actions/post'
import { useRef } from 'react'

export default function CreatePost() {
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-gray-100">
      <h2 className="text-xl font-bold mb-4 text-gray-800">New Post</h2>
      <form
        action={async (formData) => {
          await createPost(formData)
          formRef.current?.reset()
        }}
        ref={formRef}
        className="space-y-4"
      >
        <textarea
          name="content"
          className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all"
          placeholder="What's on your mind?"
          rows={3}
          required
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition duration-200 shadow-sm"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  )
}
