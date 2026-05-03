import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import CourseCard from '@/components/CourseCard'

export default async function Page() {
  const cookieStore = await cookies()
  const supabase = await createClient(cookieStore)

  const { data: lessons, error } = await supabase.from('lessons').select('*').limit(5)

  if (error) {
    console.error('Error fetching lessons:', error)
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <h1 className="text-3xl font-bold mb-8">Latest Lessons</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons?.map((lesson) => (
          <CourseCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
      {!lessons?.length && !error && <p className="text-gray-400">No lessons found.</p>}
      {error && <p className="text-red-400">Could not load lessons.</p>}
    </div>
  )
}
