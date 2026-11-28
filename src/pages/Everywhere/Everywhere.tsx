import React from 'react'
import { MapPin, ArrowUpRight } from 'lucide-react'

// Теперь мы используем локальные фотографии из папки public/street/
const works = [
  {
    id: 1,
    title: 'Уличный мурал', // Можешь поменять название
    location: 'Москва',      // Можешь поменять локацию
    imageUrl: '/street/1.jpg', // Путь к твоей первой фотографии
    size: 'large',
  },
  {
    id: 2,
    title: 'Граффити на стене', 
    location: 'Санкт-Петербург',
    imageUrl: '/street/2.jpg', // Путь ко второй фотографии
    size: 'small',
  },
  // Ниже оставил еще 2 картинки-заглушки для красоты галереи, 
  // можешь их потом тоже заменить на свои фото
  {
    id: 3,
    title: 'Арт-объект в парке',
    location: 'Казань',
    imageUrl: 'https://images.unsplash.com/photo-1525909002716-7a9690c0568c?auto=format&fit=crop&q=80&w=800',
    size: 'small',
  },
  {
    id: 4,
    title: 'Фестиваль уличного искусства',
    location: 'Екатеринбург',
    imageUrl: 'https://images.unsplash.com/photo-1517816414238-745ea3750adc?auto=format&fit=crop&q=80&w=800',
    size: 'large',
  },
]

const Everywhere: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Заголовок страницы */}
      <div className="text-center max-w-3xl mx-auto py-10">
        <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <MapPin className="w-8 h-8 text-primary-600 dark:text-primary-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Мы <span className="text-primary-600">везде</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Город — наше полотно. Мы оставляем след везде, где бываем. 
          От заброшенных стен до коммерческих пространств.
        </p>
      </div>

      {/* Галерея */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {works.map((work) => (
          <div
            key={work.id}
            className={`group relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 ${
              work.size === 'large' ? 'md:col-span-2 md:h-[500px]' : 'h-[350px]'
            }`}
          >
            <img
              src={work.imageUrl}
              alt={work.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            
            {/* Затемнение и текст при наведении */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8">
              <span className="text-primary-400 text-sm font-medium mb-1 flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{work.location}</span>
              </span>
              <div className="flex items-end justify-between">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {work.title}
                </h3>
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors cursor-pointer">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Everywhere