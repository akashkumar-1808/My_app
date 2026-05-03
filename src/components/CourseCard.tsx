interface Lesson {
  id: string;
  title: string;
  description?: string;
  image_url?: string;
}

export default function CourseCard({ lesson }: { lesson: Lesson }) {
  return (
    <div className="bg-[#1e293b] border border-gray-800 rounded-xl overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
      {lesson.image_url ? (
        <img src={lesson.image_url} alt={lesson.title} className="w-full h-48 object-cover" />
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <span className="text-4xl">📚</span>
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{lesson.title}</h3>
        {lesson.description && (
          <p className="text-gray-400 text-sm line-clamp-3">{lesson.description}</p>
        )}
        <div className="mt-4 flex items-center justify-between">
          <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
            Start Lesson →
          </button>
        </div>
      </div>
    </div>
  )
}
