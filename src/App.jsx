import { useEffect, useState } from 'react'
import infraImg from './img/infra.jpg'
import penroseImg from './img/penrose.jpg'
import toyota2Img from './img/toyota2.jpeg'
import prompts from './prompts.js'

function Section({ number, question, image, alt, children }) {
  return (
    <section className="section">
      <div className="section-image">
        <img src={image} alt={alt} />
      </div>
      <div className="section-text">
        <span className="section-label">Question {number}</span>
        <h2>{question}</h2>
        <span className="section-label">Answer</span>
        <div className="answer">{children}</div>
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
      <nav className="home-buttons">
        <a href="#/questions" className="ask-button">
          if you-ask, you shall receive
        </a>
        <a href="#/behind-the-scenes" className="ask-button">
          behind the scenes
        </a>
        <a href="#/author" className="ask-button">
          meet the author
        </a>
      </nav>
    </>
  )
}

function BehindTheScenesPage() {
  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>
      <h2 className="page-heading">behind the scenes</h2>
      <p className="page-intro">The prompts given to Claude to build this site, in order.</p>
      <ol className="timeline">
        {prompts.map((prompt, i) => (
          <li key={prompt.time} className="timeline-item">
            <time dateTime={prompt.time}>
              {new Date(prompt.time).toLocaleString(undefined, {
                month: 'short', day: 'numeric', year: 'numeric',
                hour: 'numeric', minute: '2-digit',
              })}
            </time>
            <span className="timeline-step">Prompt {i + 1}</span>
            <p>{prompt.text}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

function AuthorPage() {
  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>
      <div className="hero" style={{ '--hero-image': `url(${toyota2Img})` }}>
        <h1 className="site-title">carson</h1>
      </div>
      <section className="author-body">
        <span className="section-label">Words from Author</span>
        <p>Hello! I'm Carson.
        </p>
        <p>
          I hope this website finds you well. This was built with the intention of answering your questions in a 
          different and somewhat unique way. I hope you enjoy looking around and reading the responses.
        </p>
        <p>
          I'm also a huge Toyota Supra fan, so I figured the pictures and colours would be a good fit. 
        </p>
        <p>
          Thank you for your time!
        </p>
        <p>
          - Carson
        </p>
      </section>
      <section className="author-links">
        <span className="section-label">Codebase</span>
        <a href="https://github.com/carsonbennett1/you-ask" target="_blank" rel="noopener noreferrer">
          github.com/carsonbennett1/you-ask
        </a>
      </section>
    </>
  )
}

function QuestionsPage() {
  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>

      <Section number={1} question="Imagine you are hiring an intern. Create a task for the candidates to complete." image={infraImg} alt="Question-1">
        <p>
          My task for an intern candidate would be to do research into an infrastructure and systems topic. I feel that the world of AI has produced
          a tremendous amount of desire for new development when there is plenty of existing infrastructure that needs to be worked on.
        </p>
        <p>
          As a member of the CSCU at UBC Okanagan, we spent a considerable amount of time discussing a topic for BC Hacks '26. A topic that I was rooting
          for stressed researching topics on current infrastructure and systems. There are plenty of outdated systems that the majority of people depend on
          and that have significant gaps in their functionality.
        </p>
        <p>
          Consider the current state of air traffic control systems. There is a considerable gap that needs to be addressed in bringing these important systems up to date.
        </p>
      </Section>

      <Section number={2} question="What is Roger Penrose’s view on consciousness and AI? Do you agree or disagree? Explain." image={penroseImg} alt="Question-2">
        <p>
          Roger Penrose's view on consciousness and AI is that we can't call machines intelligent as that would imply that they have consciousness. Penrose does not subscribe to the
          idea that machines are capable of consciousness, so labeling them as AI is incorrect. He argues that intelligence is not solely computational.
        </p>
        <p>
          I agree and understand where Roger Penrose is coming from with his views on the naming behind Artificial Intelligence (AI), and that intelligence would involve consciousness.
          With that said, I also somewhat disagree and would argue that the term artificial intelligence can be relative based on how people define intelligence. For me, intelligence does not go hand in
          hand with consciousness. Being able to intelligently solve problems and come to a conclusion doesn't require consciousness. I would say that intelligence is founded in
          complex topics overall - for example, topics of creativity, ethics, morality, religion, and philosophy that are brought on by AI indicate a higher form
          of intelligence than pure outright problem solving.
        </p>
        <p>
          While I can argue about the definition of intelligence, I do agree with Penrose that machines do not necessarily achieve the same levels of intelligence or consciousness when solving
          problems. AI is able to follow a set of rules and understood patterns to solve problems, but it does not have the ability to learn through trial and error in the same way that humans do.
        </p>
        <p>
          In conclusion, I would say that I both agree and disagree with Penrose's views. I agree that machine intelligence is often exaggerated for its abilities, but I would also stress that
          AI in itself is still a form of intelligence, just not the same as human intelligence.
        </p>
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
        {route === '#/questions' ? <QuestionsPage />
          : route === '#/behind-the-scenes' ? <BehindTheScenesPage />
          : route === '#/author' ? <AuthorPage />
          : <HomePage />}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} you-ask</p>
      </footer>
    </>
  )
}
