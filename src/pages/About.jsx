import SEO from '../components/SEO'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <SEO 
        title="About TechPater | Real Business Growth" 
        description="TechPater is a digital marketing and WordPress agency helping businesses worldwide improve online presence and turn traffic into real results." 
      />
      
      {/* Hero */}
      <section className="section section-light" style={{ padding: '6rem 0' }}>
        <div className="container text-center">
          <h1 className="heading-xl">A Digital Marketing Agency Focused on Real Business Growth</h1>
          <p className="subheading" style={{ marginTop: '1.5rem', marginBottom: '3rem' }}>
            TechPater is a digital marketing and WordPress agency helping businesses improve their online presence and turn digital traffic into real business results.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="section section-white">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ marginBottom: '4rem' }}>
            <p style={{ fontSize: '1.125rem', marginBottom: '1.5rem', color: 'var(--color-text)' }}>
              Our services are available worldwide, and we work with brands that want practical growth through SEO, PPC, social media, and WordPress solutions.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              At TechPater, we believe digital growth should be clear, measurable, and aligned with business goals. We combine marketing strategy, technical knowledge, and creative execution to help businesses build stronger visibility online.
            </p>
            <p>
              Our brand message is built around being a growth partner. We bring long-term experience, first-page ranking success, and a vast portfolio of completed website projects into every engagement. Whether building a custom WordPress theme or managing a targeted PPC campaign, our focus remains on measurable success.
            </p>
          </div>

          <div style={{ padding: '3rem', backgroundColor: '#FAFAFA', borderRadius: 'var(--radius-lg)' }}>
            <h2 className="heading-lg" style={{ color: 'var(--color-primary-dark)' }}>Our Mission</h2>
            <p>
              Our mission is to help businesses grow with honest strategy, strong execution, and digital solutions that create lasting value. We aim to become a trusted partner for brands that want results, not just reports.
            </p>
            <hr style={{ margin: '2rem 0', borderColor: 'var(--color-border)' }} />
            <h2 className="heading-lg" style={{ color: 'var(--color-primary-dark)' }}>Our Vision</h2>
            <p>
              Our vision is to help businesses worldwide build stronger digital brands through search visibility, smart advertising, meaningful content, and scalable WordPress systems.
            </p>
          </div>
          
          <div className="text-center" style={{ marginTop: '4rem' }}>
            <Link to="/contact/" className="btn btn-primary">Start Your Growth Journey Today</Link>
          </div>
        </div>
      </section>
    </>
  )
}
