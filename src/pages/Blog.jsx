import SEO from '../components/SEO'
import { Link } from 'react-router-dom'

export default function Blog() {
  const posts = [
    { title: "SEO vs PPC: Which Is Better for Your Business?", url: "/seo-vs-ppc/" },
    { title: "Importance of SEO in Digital Marketing", url: "/importance-of-seo-in-digital-marketing/" },
    { title: "How to Promote Your Business Through Digital Marketing", url: "/how-to-promote-business-through-digital-marketing/" },
    { title: "How to Get Web Design Clients", url: "/how-to-get-web-design-clients/" },
    { title: "How to Design a Web Page Template", url: "/how-to-design-a-web-page-template/" },
    { title: "How to Choose a Digital Marketing Agency", url: "/how-to-choose-digital-marketing-agency/" },
    { title: "How to Choose a Web Designer (Key Factors)", url: "/how-to-choose-a-web-designer-key/" },
    { title: "How SEO Helps Your Business", url: "/how-seo-helps-your-business/" },
    { title: "How Do I Maintain My Website SEO?", url: "/how-do-i-maintain-my-website-seo/" },
    { title: "How Do I Maintain a Website? (Essential Checklist)", url: "/how-do-i-maintain-a-website-essential/" },
    { title: "Why SEO Is Important for Small Business", url: "/why-seo-is-important-for-small-business/" },
    { title: "Why Hire a Web Designer for Your Business?", url: "/why-hire-a-web-designer-for-your-business/" },
    { title: "Which Industry Needs Digital Marketing Most?", url: "/which-industry-needs-digital-marketing/" },
    { title: "When Did Walmart Refresh Their Web Design?", url: "/when-did-walmart-refresh-the-web-design/" },
    { title: "What Is a Digital Marketing Agency?", url: "/what-is-a-digital-marketing-agency/" },
    { title: "What Does Scaffolding Mean in Web Design?", url: "/what-does-it-mean-scaffolding-web-design/" },
    { title: "The 7 Steps to Planning an Effective Website", url: "/what-are-the-7-steps-to-planning-an-effective-website/" },
  ];

  return (
    <>
      <SEO 
        title="Marketing & WordPress Blog" 
        description="Read the latest articles on SEO, PPC, social media marketing, and WordPress web design from TechPater." 
      />
      
      {/* Hero */}
      <section className="section bg-white text-center" style={{ backgroundColor: 'var(--color-bg)', padding: '6rem 0' }}>
        <div className="container">
          <h1 className="heading-xl">Insights and Knowledge</h1>
          <p className="subheading" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            Learn the best strategies in SEO, Digital Marketing, and WordPress Development.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-3">
            {posts.map((post, index) => (
              <div className="card" key={index}>
                <h3 className="heading-md" style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{post.title}</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                  Discover actionable advice and expert answers to some of the most common questions in digital growth and web design.
                </p>
                <Link to={post.url} style={{ fontWeight: '600', color: 'var(--color-primary)' }}>Read Article →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
