import { createClient } from '@/utils/supabase/server'

export default async function TestConnectionPage() {
  const supabase = await createClient()
  
  let message = ''
  let errorDetail = ''
  let success = false

  try {
    const { data, error } = await supabase.from('posts').select('count', { count: 'exact', head: true })
    
    if (error) {
      message = 'Connection Failed'
      errorDetail = JSON.stringify(error, null, 2)
    } else {
      success = true
      message = 'Connection Successful'
      errorDetail = `Found ${data} posts (or null if head request)`
    }
  } catch (e: any) {
    message = 'Unexpected Error'
    errorDetail = e.message
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
      
      <div className={`p-4 rounded-lg border ${success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
        <h2 className={`font-bold ${success ? 'text-green-800' : 'text-red-800'}`}>
          {message}
        </h2>
        <pre className="mt-2 p-2 bg-white rounded border overflow-auto text-sm">
          {errorDetail}
        </pre>
      </div>

      <div className="mt-8">
        <h3 className="font-bold mb-2">Environment Variables Check</h3>
        <ul className="list-disc pl-5">
          <li>
            NEXT_PUBLIC_SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Set' : '❌ Missing'}
          </li>
          <li>
            NEXT_PUBLIC_SUPABASE_ANON_KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing'}
          </li>
        </ul>
      </div>
    </div>
  )
}
