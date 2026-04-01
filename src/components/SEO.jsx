import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, url }) {
  const siteTitle = 'TechPater | Digital Marketing and WordPress Services'
  const fullTitle = title ? `${title} | TechPater` : siteTitle
  const canonicalUrl = url ? `https://techpater.com${url}` : 'https://techpater.com'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}
