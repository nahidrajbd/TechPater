import SEO from '../components/SEO'

export default function Contact() {
  return (
    <>
      <SEO 
        title="Contact Us | Book Free Consultation" 
        description="Whether you need SEO, PPC, social media marketing, a new WordPress website, or custom WordPress development, TechPater is ready to help." 
      />
      
      {/* Hero */}
      <section className="section bg-white" style={{ backgroundColor: 'var(--color-bg)', padding: '6rem 0' }}>
        <div className="container text-center" style={{ maxWidth: '800px' }}>
          <h1 className="heading-xl">Let’s Talk About Your Project</h1>
          <p className="subheading" style={{ marginTop: '1.5rem' }}>
            Whether you need SEO, PPC, social media marketing, a new WordPress website, or custom WordPress development, TechPater is ready to help. Book a free consultation and let’s discuss how to grow your business online.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section section-white">
        <div className="container grid-2" style={{ alignItems: 'flex-start' }}>
          
          <div className="card" style={{ padding: '3rem' }}>
            <h2 className="heading-md" style={{ marginBottom: '2rem' }}>Send Us a Message</h2>
            <form onSubmit={(e) => { e.preventDefault(); alert('Form submission simulated.') }}>
              <div className="form-group grid-2" style={{ gap: '1rem' }}>
                <div>
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" required />
                </div>
                <div>
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-input" required />
                </div>
              </div>
              <div className="form-group grid-2" style={{ gap: '1rem' }}>
                <div>
                  <label className="form-label">Company Name</label>
                  <input type="text" className="form-input" />
                </div>
                <div>
                  <label className="form-label">Website URL</label>
                  <input type="url" className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Service Needed</label>
                <select className="form-input" required>
                  <option value="">Select a service</option>
                  <option value="seo">SEO</option>
                  <option value="ppc">PPC Advertising</option>
                  <option value="smm">Social Media Marketing</option>
                  <option value="web">WordPress Development</option>
                  <option value="other">Other / Multi-Service</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Project Details & Goals</label>
                <textarea className="form-textarea" rows="4" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Request Free Consultation</button>
            </form>
          </div>

          <div style={{ padding: '2rem' }}>
            <h2 className="heading-md" style={{ marginBottom: '2rem' }}>Why Contact TechPater?</h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem', lineHeight: '1' }}>✓</span>
                <div>
                  <strong style={{ display: 'block', color: 'var(--color-text)', fontSize: '1.125rem' }}>Free 20-minute consultation</strong>
                  <span style={{ color: 'var(--color-text-light)' }}>Discuss your goals with zero pressure.</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem', lineHeight: '1' }}>✓</span>
                <div>
                  <strong style={{ display: 'block', color: 'var(--color-text)', fontSize: '1.125rem' }}>Free SEO audit available</strong>
                  <span style={{ color: 'var(--color-text-light)' }}>Understand exactly where your site stands.</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem', lineHeight: '1' }}>✓</span>
                <div>
                  <strong style={{ display: 'block', color: 'var(--color-text)', fontSize: '1.125rem' }}>Worldwide service support</strong>
                  <span style={{ color: 'var(--color-text-light)' }}>We handle clients globally with flexible solutions.</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem', lineHeight: '1' }}>✓</span>
                <div>
                  <strong style={{ display: 'block', color: 'var(--color-text)', fontSize: '1.125rem' }}>All-in-one digital team</strong>
                  <span style={{ color: 'var(--color-text-light)' }}>Marketing and development services directly in one place.</span>
                </div>
              </li>
            </ul>
          </div>
          
        </div>
      </section>
    </>
  )
}
