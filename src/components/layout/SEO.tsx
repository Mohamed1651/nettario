import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title: string
  description: string
  path: string
}

const SITE_NAME = 'Nettario'
// TODO: confirm this once the domain is actually registered/deployed.
const SITE_URL = 'https://nettario.com'

export default function SEO({ title, description, path }: SEOProps) {
  const url = `${SITE_URL}${path}`
  const fullTitle = `${title} | ${SITE_NAME}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
