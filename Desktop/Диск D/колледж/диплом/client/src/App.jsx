import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-white transition-colors">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-primary">🎭 DanceStudio</h1>
          <nav className="hidden md:flex gap-6">
            <a href="/styles" className="hover:text-primary transition-colors">Стили</a>
            <a href="/schedule" className="hover:text-primary transition-colors">Расписание</a>
            <a href="/contacts" className="hover:text-primary transition-colors">Контакты</a>
          </nav>
          <button className="btn-primary text-sm py-2 px-4">Войти</button>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Другие маршруты будут добавлены позже */}
        </Routes>
      </main>
      
      <footer className="bg-dark-surface text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>© 2026 Dance Studio Platform. Все права защищены.</p>
        </div>
      </footer>
    </div>
  )
}

// Заглушка для домашней страницы
function HomePage() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-4xl font-bold mb-4">Добро пожаловать в студию современных танцев</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
        Откройте для себя мир движения, энергии и самовыражения
      </p>
      <button className="btn-primary">Записаться на пробное занятие</button>
    </section>
  )
}

export default App