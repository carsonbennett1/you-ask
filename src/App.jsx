import { useEffect, useState } from 'react'

function Section({ label, image, alt, children }) {
  return (
    <section className="section">
      <div className="section-image">
        <img src={image} alt={alt} />
      </div>
      <div className="section-text">
        <h2>{label}</h2>
        {children}
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <div className="hero">
        <h1 className="site-title">you-ask</h1>
      </div>
      <a href="#/questions" className="ask-button">
        if you-ask, you shall receive
      </a>
    </>
  )
}

function QuestionsPage() {
  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>

      <Section label="Question" image="https://placehold.co/400x300/e5e5e5/c62828?text=Q" alt="Question">
        <p>What is the question you want answered? Replace this text with your question.</p>
      </Section>

      <Section label="Answer" image="https://placehold.co/400x300/e5e5e5/c62828?text=A" alt="Answer">
        <p>Here is the answer to the question. Replace this text with your answer.</p>
      </Section>
    </>
  )
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <>
      <main>
        {route === '#/questions' ? <QuestionsPage /> : <HomePage />}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} you-ask</p>
      </footer>
    </>
  )
}
