import SEO from '../components/SEO'
import { Link } from 'react-router-dom'

export default function GenericPage({ title, type = 'service', content }) {
  const isBlog = type === 'blog'
  
  return (
    <>
      <SEO 
        title={title} 
        description={`Read about ${title}. TechPater provides professional digital marketing and web development services.`} 
      />
      <section className="section bg-white text-center" style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '6rem 2rem' }}>
        <div className="container">
          <p style={{ color: 'var(--color-primary-light)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.875rem', fontWeight: 'bold' }}>
            {isBlog ? 'Blog Article' : 'Service & Information'}
          </p>
          <h1 className="heading-lg" style={{ color: 'white', marginTop: '1rem', marginBottom: '2rem' }}>{title}</h1>
        </div>
      </section>
      
      <section className="section section-light">
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {content ? (
            <div className="content-body" dangerouslySetInnerHTML={{ __html: content }} />
          ) : (
            <>
              <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem', color: 'var(--color-text)' }}>
                Welcome to our dedicated page for <strong>{title}</strong>. As part of our ongoing commitment to preserving valuable content and improving user experience during our site migration, we have ensured this URL remains active.
              </p>
              <p style={{ marginBottom: '2rem' }}>
                TechPater is a digital marketing agency that helps businesses grow through smart strategy, better visibility, and conversion-focused digital solutions. We combine marketing strategy, technical knowledge, and creative execution to help businesses build stronger visibility online.
              </p>
              
              <div className="card" style={{ marginTop: '3rem', textAlign: 'center' }}>
                <h3 className="heading-md" style={{ marginBottom: '1rem' }}>Need this service?</h3>
                <p style={{ marginBottom: '2rem' }}>Let's discuss how we can help your business grow with expert and measurable digital strategies.</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <Link to="/contact/" className="btn btn-primary">Book Free Consultation</Link>
                  <Link to="/services/" className="btn btn-secondary">View All Services</Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
