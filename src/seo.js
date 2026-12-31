// What search engines and AI assistants read about us. Used only at build time (scripts/prerender.mjs).
// Everything here must also be true and visible on the site.
import { faqs } from './faqs.js'
import { pages } from './pages.js'

const site = 'https://fornexus.in'
const org = { '@id': `${site}/#organization` }

export const about =
  'FORNEXUS is an AI product company in India. It builds NexLogistics AI, dispatch software for transport companies, and NYC (Near You Care), an app to book home appliance repairs. It also builds custom AI agents for businesses.'

const products = [
  {
    id: 'nexlogistics',
    name: 'NexLogistics AI',
    category: 'BusinessApplication',
    description: 'Dispatch software for transport companies. It sends loads to WhatsApp driver groups, reads replies in English, Tamil and Hindi, and helps the dispatcher choose a driver.',
    features: ['Send loads to WhatsApp driver groups', 'Understands driver replies in English, Tamil and Hindi', 'Bookings by phone with an AI voice agent', 'Tracking link for customers', 'Reports of loads, income and profit'],
    image: '/assests/products/nexlogistics-overview.webp',
  },
  {
    id: 'nyc',
    name: 'NYC (Near You Care)',
    category: 'LifestyleApplication',
    description: 'An app to book AC, fridge and washing machine repairs at home, with a separate app for technicians. Starting in and around Neyveli, Tamil Nadu.',
    features: ['Book a day and time slot', 'Follow the technician on a map', 'Door PIN to confirm the technician', 'Approve the price before the repair starts', 'Separate app for technicians'],
    image: '/assests/products/nyc-track.webp',
  },
]

const services = [
  ['Customer support agents', 'AI agents that answer common customer questions at any hour and pass the difficult ones to your team.'],
  ['Data analysis agents', 'AI agents that read spreadsheets and databases and explain in plain words what changed.'],
  ['Workflow automation', 'AI agents that take over data entry, lead routing, invoices and follow-up emails.'],
  ['Voice agents', 'AI agents that answer calls, confirm appointments and follow up with leads.'],
]

const questions = (id, url) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: id.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
})

/** The data for one page, as one schema.org graph. */
export function structuredData(page) {
  const url = site + page.path
  const graph = [
    {
      '@type': 'Organization',
      ...org,
      name: 'FORNEXUS',
      url: `${site}/`,
      logo: `${site}/assests/x1.png`,
      description: about,
      email: 'fornexus94@gmail.com',
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      areaServed: { '@type': 'Country', name: 'India' },
      knowsAbout: ['AI agents', 'Workflow automation', 'Voice agents', 'Transport dispatch software'],
      sameAs: ['https://instagram.com/for.nexus', 'https://linkedin.com/company/fornexus'],
      contactPoint: { '@type': 'ContactPoint', telephone: '+91-6380596859', contactType: 'sales', availableLanguage: ['English', 'Hindi', 'Tamil'] },
    },
    { '@type': 'WebSite', '@id': `${site}/#website`, name: 'FORNEXUS', url: `${site}/`, inLanguage: 'en-IN', publisher: org },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: 'en-IN', isPartOf: { '@id': `${site}/#website` }, about: org },
  ]
  if (page.id !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', `${site}/`], [page.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    })
  }
  if (page.id === 'products') {
    graph.push(
      ...products.map((p) => ({
        '@type': 'SoftwareApplication',
        '@id': `${url}#${p.id}`,
        name: p.name,
        url: `${url}#${p.id}`,
        description: p.description,
        applicationCategory: p.category,
        featureList: p.features,
        screenshot: site + p.image,
        creativeWorkStatus: 'In development',
        publisher: org,
      })),
      questions([...faqs.nexlogistics, ...faqs.nyc], url),
    )
  }
  if (page.id === 'services') {
    graph.push(
      ...services.map(([name, description]) => ({
        '@type': 'Service',
        name,
        description,
        serviceType: 'Custom AI agent development',
        provider: org,
        areaServed: { '@type': 'Country', name: 'India' },
      })),
      questions(faqs.services, url),
    )
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** A short plain-text guide to the site for AI assistants (https://llmstxt.org). */
export function llmsText() {
  const list = (rows) => rows.map(([a, b]) => `- ${a}: ${b}`).join('\n')
  const qa = (rows) => rows.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')
  return `# FORNEXUS

> ${about}

Both products are in development. They are not on sale yet. People can ask for early access.

## Pages
${pages.map((p) => `- [${p.name}](${site}${p.path}): ${p.description}`).join('\n')}

## Products
${list(products.map((p) => [p.name, p.description]))}

## Services
${list(services)}

## Contact
- WhatsApp: +91 63805 96859
- Email: fornexus94@gmail.com
- Hours: Monday to Saturday, 9 am to 8 pm IST

## Questions about NexLogistics AI
${qa(faqs.nexlogistics)}

## Questions about NYC (Near You Care)
${qa(faqs.nyc)}

## Questions about custom AI agents
${qa(faqs.services)}
`
}
