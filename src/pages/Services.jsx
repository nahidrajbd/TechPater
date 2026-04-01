import SEO from '../components/SEO'
import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <>
      <SEO 
        title="Digital Marketing & WordPress Services" 
        description="TechPater offers complete digital marketing and WordPress development services to improve visibility, generate leads, and grow online." 
      />
      
      {/* Hero */}
      <section className="section bg-white text-center" style={{ backgroundColor: 'var(--color-bg)', padding: '6rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 className="heading-xl">Digital Marketing and WordPress Services for Modern Business Growth</h1>
          <p className="subheading" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            TechPater offers complete digital marketing and WordPress development services for businesses that want to improve visibility, generate leads, and grow online.
          </p>
          <Link to="/contact/" className="btn btn-primary">Book Free Consultation</Link>
        </div>
      </section>

      {/* Services List */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2">
            
            {/* Service Item */}
            <div className="card" style={{ padding: '3rem' }}>
              <h2 className="heading-md">SEO Services</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                When customers search for services like yours, your business should be easy to find. TechPater helps improve your rankings on Google so potential customers discover your business easily.
              </p>
              <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                <li>Keyword research & On-page SEO</li>
                <li>Technical & Local SEO</li>
                <li>Link building support & Performance tracking</li>
              </ul>
              <Link to="/organic-seo/" style={{ fontWeight: '600' }}>Explore SEO Services →</Link>
            </div>

            {/* Service Item */}
            <div className="card" style={{ padding: '3rem' }}>
              <h2 className="heading-md">PPC Campaigns</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                PPC advertising helps you reach the right audience at the right time. We create and manage paid campaigns designed to increase clicks, leads, and conversions.
              </p>
              <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                <li>Google Ads & Search ads</li>
                <li>Display ads & Remarketing</li>
                <li>Conversion tracking & Analytics</li>
              </ul>
              <Link to="/ppc/" style={{ fontWeight: '600' }}>Explore PPC Services →</Link>
            </div>

            {/* Service Item */}
            <div className="card" style={{ padding: '3rem' }}>
              <h2 className="heading-md">Social Media Marketing</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                Your audience is active on social media every day. TechPater helps businesses build social presence through strategy, engaging content, and fast ROI advertising.
              </p>
              <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                <li>Social media strategy</li>
                <li>Content planning & Page management</li>
                <li>Paid social & Brand targeting</li>
              </ul>
              <Link to="/social-media-management/" style={{ fontWeight: '600' }}>Explore Social Media →</Link>
            </div>

            {/* Service Item */}
            <div className="card" style={{ padding: '3rem' }}>
              <h2 className="heading-md">WordPress Development</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                Your website should work like a salesperson for your business. TechPater builds WordPress websites that look professional, load fast, and generate leads.
              </p>
              <ul style={{ paddingLeft: '1.25rem', marginBottom: '2rem', color: 'var(--color-text-light)' }}>
                <li>Business website design</li>
                <li>Responsive landing pages</li>
                <li>Speed and SEO optimization</li>
              </ul>
              <Link to="/web-design/" style={{ fontWeight: '600' }}>Explore Web Development →</Link>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
