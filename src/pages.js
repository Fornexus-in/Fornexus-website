// Every page of the site: its address, the file the build makes for it, and what Google shows.
export const pages = [
  {
    id: 'home',
    name: 'Home',
    path: '/',
    file: 'index.html',
    title: 'FORNEXUS | AI Products & Custom AI Agents in India',
    description:
      'FORNEXUS is an AI product company in India, building NexLogistics AI for transport companies and NYC for appliance repair, plus custom AI agents.',
  },
  {
    id: 'products',
    name: 'Products',
    path: '/products',
    file: 'products.html',
    title: 'NexLogistics AI & NYC Repair App | FORNEXUS',
    description:
      'NexLogistics AI helps transport companies find a driver for every load. NYC (Near You Care) books AC, fridge and washing machine repairs. Ask for early access.',
  },
  {
    id: 'services',
    name: 'Services',
    path: '/services',
    file: 'services.html',
    title: 'Custom AI Agent Development in India | FORNEXUS',
    description:
      'Custom AI agents for customer support, voice calls, data analysis and workflow automation, built for your business by FORNEXUS in India.',
  },
]

/** The page for an address. "/products", "/products/" and "/products.html" are the same page. */
export function findPage(pathname) {
  const path = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return pages.find((page) => page.path === path) ?? pages[0]
}
