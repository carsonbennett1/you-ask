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

export default function App() {
  return (
    <>
      <header className="header">
        <nav>
          <span className="logo">you-ask</span>
          <a href="#">Home</a>
        </nav>
      </header>

      <main>
        <h1 className="site-title">you-ask</h1>

        <Section label="Question" image="https://placehold.co/400x300/e5e5e5/c62828?text=Q" alt="Question">
          <p>What is the question you want answered? Replace this text with your question.</p>
        </Section>

        <Section label="Answer" image="https://placehold.co/400x300/e5e5e5/c62828?text=A" alt="Answer">
          <p>Here is the answer to the question. Replace this text with your answer.</p>
        </Section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} you-ask</p>
      </footer>
    </>
  )
}
