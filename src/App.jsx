import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import GenericPage from './pages/GenericPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Core Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about/" element={<About />} />
        <Route path="/services/" element={<Services />} />
        <Route path="/contact/" element={<Contact />} />
        <Route path="/blog/" element={<Blog />} />
        <Route path="/privacy-policy/" element={<GenericPage title="Privacy Policy" />} />

        {/* Core Services Pages */}
        <Route path="/seo-course/" element={<GenericPage title="SEO Course & Training" />} />
        <Route path="/smm-course/" element={<GenericPage title="Social Media Marketing Course" />} />
        <Route path="/organic-seo/" element={<GenericPage title="Organic SEO Services That Help You Rank and Grow" />} />
        <Route path="/e-commerce-seo-agency-sydney/" element={<GenericPage title="E-Commerce SEO Agency Sydney" />} />
        <Route path="/ppc/" element={<GenericPage title="PPC Campaigns That Bring Targeted Traffic Fast" />} />
        <Route path="/shopify-seo/" element={<GenericPage title="Shopify SEO Agency" />} />
        <Route path="/wix-seo/" element={<GenericPage title="Wix SEO Strategies" />} />
        <Route path="/web-design/" element={<GenericPage title="WordPress Websites Built for Performance and Growth" />} />
        <Route path="/content-creation-services/" element={<GenericPage title="Content Creation for Search and Brand Growth" />} />
        <Route path="/social-media-management/" element={<GenericPage title="Social Media Marketing That Builds Attention and Converts" />} />
        <Route path="/local-seo-sydney/" element={<GenericPage title="Local SEO in Sydney" />} />
        <Route path="/affordable-seo-services/" element={<GenericPage title="Affordable SEO Services for Small Biz" />} />
        <Route path="/transform-your-business-with-the-power-of-seo-consulting-service-in-usa/" element={<GenericPage title="Power of SEO Consulting in the USA" />} />
        <Route path="/what-are-seo-services/" element={<GenericPage title="What Are SEO Services?" />} />

        {/* Legacy Projects (Case Studies) */}
        <Route path="/ecommerce-web-design-with-wordpress-for-silkcitystore/" element={<GenericPage title="Case Study: Silkcitystore E-commerce Web Design" />} />
        <Route path="/e-commerce-design-and-development-project/" element={<GenericPage title="Case Study: E-commerce Design & Development Project" />} />
        <Route path="/real-estate-web-design-with-wordpress-for-hujurat/" element={<GenericPage title="Case Study: Real Estate Web Design for Hujurat" />} />

        {/* Legacy Blog Posts */}
        <Route path="/seo-vs-ppc/" element={<GenericPage type="blog" title="SEO vs PPC: Which Is Better for Your Business?" />} />
        <Route path="/importance-of-seo-in-digital-marketing/" element={<GenericPage type="blog" title="Importance of SEO in Digital Marketing" />} />
        <Route path="/how-to-promote-business-through-digital-marketing/" element={<GenericPage type="blog" title="How to Promote Your Business Through Digital Marketing" />} />
        <Route path="/how-to-get-web-design-clients/" element={<GenericPage type="blog" title="How to Get Web Design Clients" />} />
        <Route path="/how-to-design-a-web-page-template/" element={<GenericPage type="blog" title="How to Design a Web Page Template" />} />
        <Route path="/how-to-choose-digital-marketing-agency/" element={<GenericPage type="blog" title="How to Choose a Digital Marketing Agency" />} />
        <Route path="/how-to-choose-a-web-designer-key/" element={<GenericPage type="blog" title="How to Choose a Web Designer (Key Factors)" />} />
        <Route path="/how-seo-helps-your-business/" element={<GenericPage type="blog" title="How SEO Helps Your Business" />} />
        <Route path="/how-do-i-maintain-my-website-seo/" element={<GenericPage type="blog" title="How Do I Maintain My Website SEO?" />} />
        <Route path="/how-do-i-maintain-a-website-essential/" element={<GenericPage type="blog" title="How Do I Maintain a Website? (Essential Checklist)" />} />
        <Route path="/why-seo-is-important-for-small-business/" element={<GenericPage type="blog" title="Why SEO Is Important for Small Business" />} />
        <Route path="/why-hire-a-web-designer-for-your-business/" element={<GenericPage type="blog" title="Why Hire a Web Designer for Your Business?" />} />
        <Route path="/which-industry-needs-digital-marketing/" element={<GenericPage type="blog" title="Which Industry Needs Digital Marketing Most?" />} />
        <Route path="/when-did-walmart-refresh-the-web-design/" element={<GenericPage type="blog" title="When Did Walmart Refresh Their Web Design?" />} />
        <Route path="/what-is-a-digital-marketing-agency/" element={<GenericPage type="blog" title="What Is a Digital Marketing Agency?" />} />
        <Route path="/what-does-it-mean-scaffolding-web-design/" element={<GenericPage type="blog" title="What Does Scaffolding Mean in Web Design?" />} />
        <Route path="/what-are-the-7-steps-to-planning-an-effective-website/" element={<GenericPage type="blog" title="The 7 Steps to Planning an Effective Website" />} />
        
        {/* Fallback 404 Route */}
        <Route path="*" element={<GenericPage title="Page Not Found" content="<p>The page you are looking for doesn't exist or has been moved.</p>" />} />
      </Route>
    </Routes>
  )
}
