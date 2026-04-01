import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer section-white">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="logo" to="/">
              Tech<span>Pater</span>
            </Link>
            <p style={{ marginTop: '1rem', maxWidth: '300px' }}>
              TechPater is a digital marketing agency helping businesses grow through SEO, PPC, social media marketing, WordPress development, and custom WordPress solutions.
            </p>
          </div>
          <div>
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/">Home</Link></li>
              <li><Link className="footer-link" to="/about/">About</Link></li>
              <li><Link className="footer-link" to="/contact/">Contact</Link></li>
              <li><Link className="footer-link" to="/blog/">Blog</Link></li>
              <li><Link className="footer-link" to="/privacy-policy/">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><Link className="footer-link" to="/services/">All Services</Link></li>
              <li><Link className="footer-link" to="/seo-course/">SEO Course</Link></li>
              <li><Link className="footer-link" to="/ppc/">PPC</Link></li>
              <li><Link className="footer-link" to="/social-media-management/">Social Media</Link></li>
              <li><Link className="footer-link" to="/web-design/">WordPress Development</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-heading">Let's Talk</h4>
            <p>Book your free consultation and start growing with TechPater.</p>
            <Link style={{ marginTop: '1rem', display: 'inline-block' }} className="btn btn-primary" to="/contact/">Book Free Consultation</Link>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} TechPater. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
