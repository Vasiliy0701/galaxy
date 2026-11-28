import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Palette, Paintbrush, Users, Phone } from 'lucide-react'
import { useArticles } from '../../hooks/useArticles'
import { Card, CardContent } from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { Loader } from '../../components/common/Loader/Loader'

const Home: React.FC = () => {
  const { articles, isLoading, fetchArticles } = useArticles()

  useEffect(() => {
    fetchArticles()
  }, [fetchArticles])

  return (
    <div className="space-y-20 pb-10">
      {/* Hero Section (Главный экран) */}
      <section className="text-center py-16 md:py-24">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight uppercase">
          GHOOSE LIFE. <br className="md:hidden" />
          <span className="text-primary-600 block mt-2">CHOOSE GALAXY🌸</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
          Мы превращаем серые стены в искусство. Уличные муралы, граффити и 
          коммерческий дизайн от команды Galaxy.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/everywhere">
            <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Смотреть наши работы
            </Button>
          </Link>
          <Link to="/articles">
            <Button variant="outline" size="lg">
              Читать блог
            </Button>
          </Link>
        </div>
      </section>

      {/* Features (Что мы делаем) */}
      <section className="py-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Что мы делаем
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Palette className="w-8 h-8" />,
              title: 'Релакс и минимал',
              description: 'Минималистичные и расслабляющие росписи, которые создают уютную атмосферу.',
              color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
            },
            {
              icon: <Paintbrush className="w-8 h-8" />,
              title: 'Граффити',
              description: 'Классическое уличное искусство, леттеринг и авторские теги.',
              color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: 'Оформление пространств',
              description: 'Создание уникальной атмосферы для кофеен, офисов и ивентов.',
              color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
            },
          ].map((feature, index) => (
            <Card key={index} hover className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="text-center pt-8">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${feature.color}`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Articles (Блог) */}
      <section className="py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Новости команды</h2>
          <Link to="/articles">
            <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Все записи
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader />
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((article) => (
              <Card key={article.id} hover clickable className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <Link to={`/articles/${article.id}`}>
                  <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-t-xl overflow-hidden">
                    {article.imageUrl ? (
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Palette className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <CardContent>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-gray-900 dark:text-white">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4">
                      {article.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{article.readingTime} мин чтения</span>
                      <span>{article.likes} ♥</span>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* CTA (Призыв к действию - контакты) */}
      <section className="bg-gray-900 dark:bg-gray-950 text-white rounded-3xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
        {/* Декор на фоне */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
        
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Хотите заказать граффити?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg">
            Свяжитесь с нами, чтобы обсудить ваш проект, эскиз и сроки. 
            Мы работаем по всей стране и за её пределами.
          </p>
          <a href="tel:+70000000000">
            <Button
              size="lg"
              className="bg-primary-600 hover:bg-primary-500 text-white border-none"
              leftIcon={<Phone className="w-5 h-5" />}
            >
              Позвонить нам
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}

export default Home