import SEO from '../components/SEO'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <SEO 
        title="Digital Marketing & WordPress Agency" 
        description="TechPater helps businesses around the world improve online visibility, generate quality leads, and build strong digital foundations." 
      />
      
      {/* Hero Section */}
      <section className="section" style={{ padding: '8rem 0', backgroundColor: '#FAFAFA' }}>
        <div className="container text-center">
          <span style={{ 
            display: 'inline-block', 
            padding: '0.5rem 1rem', 
            backgroundColor: 'var(--color-primary-light)', 
            color: 'white', 
            borderRadius: '2rem',
            fontSize: '0.875rem',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>
            Your Worldwide Digital Growth Partner
          </span>
          <h1 className="heading-xl">Grow Your Business with SEO, PPC, Social Media, and WordPress Solutions</h1>
          <p className="subheading" style={{ marginTop: '1.5rem' }}>
            TechPater helps businesses around the world improve online visibility, generate quality leads, and build strong digital foundations with expert marketing and WordPress development services.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem' }}>
            <Link to="/contact/" className="btn btn-primary">Book a Free 20-Minute Consultation</Link>
            <Link to="/contact/" className="btn btn-secondary">Get a Free SEO Audit</Link>
          </div>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '3rem', flexWrap: 'wrap', color: 'var(--color-text-light)', fontSize: '0.875rem' }}>
            <span>✓ Serving clients worldwide</span>
            <span>✓ SEO, PPC & social media experts</span>
            <span>✓ WordPress websites, themes & plugins</span>
            <span>✓ Focused on growth & leads</span>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section section-white">
        <div className="container grid-2">
          <div>
            <h2 className="heading-lg">About TechPater</h2>
            <p>
              TechPater is a digital marketing agency that helps businesses grow through smart strategy, better visibility, and conversion-focused digital solutions. We have ranked over 100 websites on the first page of Google and designed more than 300 websites over the last 10 years.
            </p>
            <p>
              We work with businesses that want more traffic, better leads, stronger branding, and a website that supports real business growth. From SEO and PPC to social media marketing and custom WordPress development, our goal is simple: help clients grow faster with the right digital systems in place.
            </p>
            <Link to="/about/" className="btn btn-primary" style={{ marginTop: '1rem' }}>Learn More About Us</Link>
          </div>
          <div style={{ 
            backgroundColor: '#F3F4F6', 
            borderRadius: 'var(--radius-lg)', 
            padding: '4rem', 
            textAlign: 'center',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem'
          }}>
            <div>
              <h3 className="heading-xl" style={{ color: 'var(--color-primary)' }}>100+</h3>
              <p>First Page Rankings</p>
            </div>
            <div>
              <h3 className="heading-xl" style={{ color: 'var(--color-primary)' }}>300+</h3>
              <p>Websites Designed</p>
            </div>
            <div>
              <h3 className="heading-xl" style={{ color: 'var(--color-primary)' }}>10+</h3>
              <p>Years Experience</p>
            </div>
            <div>
              <h3 className="heading-xl" style={{ color: 'var(--color-primary)' }}>Global</h3>
              <p>Client Reach</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="heading-lg">What We Do</h2>
            <p className="subheading">We provide complete digital marketing and WordPress services for businesses that want to grow locally, nationally, and globally.</p>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3 className="heading-md">SEO</h3>
              <p>Improve your visibility on Google and other search engines with data-driven SEO strategies that bring traffic, leads, and sales.</p>
            </div>
            <div className="card">
              <h3 className="heading-md">PPC Advertising</h3>
              <p>Launch high-performing pay-per-click campaigns that bring targeted traffic fast and return better ad spend.</p>
            </div>
            <div className="card">
              <h3 className="heading-md">Social Media Marketing</h3>
              <p>Build a stronger brand presence across social platforms with strategy, engaging content, and paid campaigns.</p>
            </div>
            <div className="card">
              <h3 className="heading-md">WordPress Development</h3>
              <p>Get a fast, mobile-friendly WordPress website designed to support your long-term business goals.</p>
            </div>
            <div className="card">
              <h3 className="heading-md">Custom Plugins & Themes</h3>
              <p>Need a custom look or function? We develop tailored WordPress themes and functional plugins from scratch.</p>
            </div>
            <div className="card">
              <h3 className="heading-md">Content & Maintenance</h3>
              <p>Support your SEO with quality content and keep your site running smoothly with our ongoing maintenance plans.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-white">
        <div className="container text-center">
          <h2 className="heading-lg" style={{ marginBottom: '3rem' }}>Why Businesses Choose TechPater</h2>
          <div className="grid-3">
            <div style={{ padding: '2rem' }}>
              <div style={{ width: '60px', height: '60px', backgroundColor: 'var(--color-primary-light)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>1</div>
              <h4 className="heading-md">Growth-Focused</h4>
              <p>We rely on transparent strategies aligned with leads, rankings, and actual ROI rather than guesswork.</p>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ width: '60px', height: '60px', backgroundColor: 'var(--color-primary-light)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>2</div>
              <h4 className="heading-md">One Integrated Team</h4>
              <p>Get strong experience in SEO, advertising, and custom WordPress development all under one roof.</p>
            </div>
            <div style={{ padding: '2rem' }}>
              <div style={{ width: '60px', height: '60px', backgroundColor: 'var(--color-primary-light)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>3</div>
              <h4 className="heading-md">Worldwide Service</h4>
              <p>Flexible and professional project support for growing businesses anywhere in the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-primary-dark)', color: 'white', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="heading-lg" style={{ color: 'white' }}>Do You Have a Project in Mind?</h2>
          <p className="subheading" style={{ color: '#E4E4E7' }}>
            Let TechPater help you grow your business with a better website, stronger rankings, targeted advertising, and smarter digital marketing.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/contact/" className="btn" style={{ backgroundColor: 'white', color: 'var(--color-primary-dark)' }}>Book Free Consultation</Link>
            <Link to="/contact/" className="btn" style={{ border: '1px solid white', color: 'white' }}>Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
