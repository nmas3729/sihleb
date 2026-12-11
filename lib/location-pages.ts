export type LocationFaq = {
  question: string
  answer: string
}

export type LocationPage = {
  location: string
  lastModified: string
  areaServed: string
  group: 'National' | 'Gauteng metros' | 'Ekurhuleni towns' | 'Western Cape' | 'KwaZulu-Natal' | 'Eastern Cape' | 'Free State'
  parentSlug?: string
  title: string
  description: string
  heading: string
  intro: string
  localPlanning: string
  planningPoints: string[]
  projectNames: string[]
  relatedSlugs: string[]
  faqs: LocationFaq[]
}

export const locationPages = {
  'web-design-south-africa': {
    location: 'South Africa',
    lastModified: '2026-12-11',
    areaServed: 'South Africa',
    group: 'National',
    title: 'Web Design South Africa | Custom Website Development – SihleB',
    description: 'Professional web design, custom development, hosting and maintenance for South African businesses. Based in Gauteng, serving clients nationwide.',
    heading: 'Professional web design and custom development across South Africa.',
    intro: 'Based in Gauteng, SihleB Digital Studio works remotely with businesses throughout South Africa. We design and develop business websites, e-commerce experiences and custom web functionality, with hosting and technical support available after launch.',
    localPlanning: 'A South African business serving customers in several provinces needs to explain its actual coverage, delivery or appointment arrangements, and the right route to enquire. We keep those details separate from the Gauteng studio base and plan pages around real customer tasks rather than adding city names without useful information.',
    planningPoints: [
      'State where your team works, delivers or accepts appointments, and where it does not.',
      'Choose lead forms, booking requests or e-commerce checkout to match the customer journey.',
      'Create local pages only when each area needs distinct, accurate service information.',
    ],
    projectNames: ['Travel Class SA', 'Siko Mining Services', 'Eclipse Power Energy', 'Armstrong SVT', 'Lolly Beauty Bar'],
    relatedSlugs: [
      'web-design-ekurhuleni',
      'web-design-johannesburg',
      'web-design-pretoria',
      'web-design-cape-town',
      'web-design-durban',
      'web-design-gqeberha',
      'web-design-bloemfontein',
    ],
    faqs: [
      {
        question: 'Can SihleB work with a business outside Gauteng?',
        answer: 'Yes. SihleB is based in Gauteng and works remotely with businesses across South Africa. Project discussions, reviews and handover are handled directly with the team.',
      },
      {
        question: 'Can one website serve customers in several provinces?',
        answer: 'Yes. We can structure service, delivery and contact information for the areas your business genuinely serves. The right page structure depends on your offer and should give each visitor useful details, not just repeat city names.',
      },
      {
        question: 'What does a website package cost?',
        answer: 'Studio packages start at R7,700 for Essential, with Launch at R13,700, Growth at R18,500 and Signature from R32,000. The final quote depends on the agreed scope and functionality.',
      },
    ],
  },
  'web-design-ekurhuleni': {
    location: 'Ekurhuleni',
    lastModified: '2026-12-11',
    areaServed: 'Ekurhuleni, Gauteng',
    group: 'Gauteng metros',
    parentSlug: 'web-design-south-africa',
    title: 'Web Design Ekurhuleni | Custom Website Development – SihleB',
    description: 'Web design, custom development and website care for Ekurhuleni businesses, including Benoni, Boksburg, Kempton Park and Germiston.',
    heading: 'Web design and development for Ekurhuleni businesses.',
    intro: 'SihleB is based in Gauteng and works remotely with businesses across Ekurhuleni. We build clear, responsive business websites and custom functionality, with hosting and maintenance available after launch.',
    localPlanning: 'Ekurhuleni businesses can serve one town or several. A professional service may need a clear service-area and consultation route, while a retailer or industrial supplier may need product details and a quote path. The page structure should explain those differences without creating a near-identical page for every suburb.',
    planningPoints: [
      'Name only the Ekurhuleni towns your team confirms it serves.',
      'Separate product, trade or professional-service enquiries when they need different information.',
      'Keep opening, contact and quote details easy to find on a phone.',
    ],
    projectNames: ['Siko Mining Services', 'Armstrong SVT', 'Eclipse Power Energy'],
    relatedSlugs: [
      'web-design-benoni',
      'web-design-boksburg',
      'web-design-kempton-park',
      'web-design-germiston',
      'web-design-springs',
      'web-design-brakpan',
      'web-design-edenvale',
      'web-design-bedfordview',
    ],
    faqs: [
      {
        question: 'Which parts of Ekurhuleni can SihleB serve?',
        answer: 'We work remotely with businesses across Ekurhuleni, including Benoni, Boksburg, Kempton Park, Germiston, Springs, Brakpan, Edenvale and Bedfordview.',
      },
      {
        question: 'Should an Ekurhuleni business have a page for every town?',
        answer: 'Not automatically. A location page is useful when it answers real questions about coverage, services or customer arrangements in that area. We can first assess whether a single well-organised service page is more helpful.',
      },
      {
        question: 'Are the portfolio examples on this page Ekurhuleni clients?',
        answer: 'The named projects are examples from SihleB’s wider portfolio. They are not represented as Ekurhuleni-based clients.',
      },
    ],
  },
  'web-design-johannesburg': {
    location: 'Johannesburg',
    lastModified: '2026-12-11',
    areaServed: 'Johannesburg, Gauteng',
    group: 'Gauteng metros',
    parentSlug: 'web-design-south-africa',
    title: 'Web Design Johannesburg | Custom Website Development – SihleB',
    description: 'Professional web design and custom development for Johannesburg businesses, from Sandton and Rosebank to Randburg and Soweto.',
    heading: 'Web design for Johannesburg businesses.',
    intro: 'SihleB helps Johannesburg businesses explain their services, present their work and make enquiries straightforward. We work remotely from Gauteng and can build a new website, improve an existing one or scope custom functionality.',
    localPlanning: 'A Johannesburg firm may work in one district or across a broad service area. For professional firms, consultants and B2B providers, the site can prioritise expertise, service scope and qualified enquiries; retailers and hospitality businesses may need product, menu, booking or visit details instead. We confirm the business model before choosing pages.',
    planningPoints: [
      'Use Sandton, Rosebank, Randburg, Fourways, Midrand, the CBD or Soweto only where your coverage supports it.',
      'Organise professional credentials, product details and quote requests for the right audience.',
      'Make calls, WhatsApp and project enquiries straightforward on mobile.',
    ],
    projectNames: ['NMAS Innovations', 'Travel Class SA', 'Armstrong SVT'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-pretoria'],
    faqs: [
      {
        question: 'Can you include Sandton, Rosebank or other Johannesburg districts in my website?',
        answer: 'Yes, where those places reflect your real service coverage. We can organise useful area information on the right page instead of creating near-identical pages for districts you do not separately serve.',
      },
      {
        question: 'Does SihleB have a Johannesburg office?',
        answer: 'SihleB is based in Gauteng and serves Johannesburg businesses remotely. This service page describes coverage; it does not claim a separate office in Johannesburg.',
      },
      {
        question: 'Can I request custom forms or integrations?',
        answer: 'Yes. We can scope custom enquiry forms, integrations and other website functionality after confirming the requirements. These additions are quoted according to project scope.',
      },
    ],
  },
  'web-design-pretoria': {
    location: 'Pretoria',
    lastModified: '2026-12-11',
    areaServed: 'Pretoria, City of Tshwane, Gauteng',
    group: 'Gauteng metros',
    parentSlug: 'web-design-south-africa',
    title: 'Web Design Pretoria | Custom Website Development – SihleB',
    description: 'Custom website design, development, hosting and support for Pretoria and Tshwane businesses. Based in Gauteng; working remotely.',
    heading: 'Website design for Pretoria and Tshwane businesses.',
    intro: 'SihleB works remotely with businesses in Pretoria and across the City of Tshwane. We build business websites that organise information clearly, support enquiries and can grow into custom web functionality when the project needs it.',
    localPlanning: 'A Pretoria consultancy, professional practice or service business may receive enquiries from different parts of Tshwane. Clear service descriptions, verified credentials and an accurate coverage area help visitors decide whether to enquire. The website should distinguish that coverage from the business’s actual contact or registered address.',
    planningPoints: [
      'Mention Centurion, Hatfield, Menlyn or other Tshwane areas only if they are genuinely served.',
      'Put professional services, supplied credentials and next steps in a clear order.',
      'Make enquiry and consultation options easy to use from a phone.',
    ],
    projectNames: ['Travel Class SA', 'Eclipse Power Energy', 'Lolly Beauty Bar'],
    relatedSlugs: ['web-design-johannesburg', 'web-design-ekurhuleni'],
    faqs: [
      {
        question: 'Do you work with businesses across Pretoria and Tshwane?',
        answer: 'Yes. SihleB is based in Gauteng and works remotely with businesses in Pretoria and the wider City of Tshwane.',
      },
      {
        question: 'Can my website show several service areas around Pretoria?',
        answer: 'Yes. We can identify the areas you cover and present them in a helpful way. We do not add unverified addresses or imply that service areas are branch offices.',
      },
      {
        question: 'Can you build a website for a professional service?',
        answer: 'Yes. We can structure service details, credentials supplied by your business, common questions and enquiry routes around your project requirements.',
      },
    ],
  },
  'web-design-benoni': {
    location: 'Benoni',
    lastModified: '2026-12-11',
    areaServed: 'Benoni, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Benoni | Custom Business Websites – SihleB',
    description: 'Custom web design, development, hosting and maintenance for Benoni businesses, delivered remotely by a Gauteng-based studio.',
    heading: 'Web design for Benoni businesses.',
    intro: 'From Benoni, customers may need to understand what a business offers, where it works and how to request a quote. SihleB builds responsive business websites around those practical questions and works remotely from Gauteng.',
    localPlanning: 'For a Benoni SME, retailer, professional practice or local service business, visitors often need practical details before they contact you: what is offered, opening or appointment arrangements, and whether the business serves their part of Ekurhuleni. We can make those details prominent without claiming a local SihleB office.',
    planningPoints: [
      'Give core services, retail products or professional offerings a clear structure.',
      'Show confirmed opening, booking and service-area information before the enquiry form.',
      'Offer a suitable quote, call or WhatsApp route for local customers.',
    ],
    projectNames: ['Lolly Beauty Bar', 'Armstrong SVT'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-boksburg', 'web-design-springs'],
    faqs: [
      {
        question: 'Can you build a website for a Benoni service business?',
        answer: 'Yes. We can structure your services, service-area details, contact options and quote or booking journey around your business and the customers you serve.',
      },
      {
        question: 'Will a website help customers see whether I serve their area?',
        answer: 'A clear service-area section can help visitors understand your coverage before they contact you. We only include locations you confirm your business serves.',
      },
      {
        question: 'Is there a separate Benoni office?',
        answer: 'No local office is being claimed on this page. SihleB is based in Gauteng and provides website services remotely.',
      },
    ],
  },
  'web-design-boksburg': {
    location: 'Boksburg',
    lastModified: '2026-12-11',
    areaServed: 'Boksburg, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Boksburg | Custom Business Websites – SihleB',
    description: 'Website design and custom development for Boksburg businesses, with hosting and ongoing technical support from SihleB.',
    heading: 'Business websites designed for Boksburg.',
    intro: 'SihleB works remotely with Boksburg businesses that need a professional website, a clearer presentation of their services or a more useful way to receive enquiries.',
    localPlanning: 'Boksburg industrial, logistics, engineering and commercial-service businesses can have different audiences and enquiry needs from a walk-in retailer. A useful site can explain capabilities, service coverage and product information, then route detailed quote requests to the right team. Only verifiable specifications and credentials should be published.',
    planningPoints: [
      'Present industrial capabilities, engineering services or product ranges in scannable pages.',
      'Use quote forms to request the project details your team actually needs.',
      'Distinguish Boksburg coverage from any wider delivery or distribution area.',
    ],
    projectNames: ['Siko Mining Services', 'Armstrong SVT'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-benoni', 'web-design-germiston'],
    faqs: [
      {
        question: 'Can a Boksburg company have separate product and service pages?',
        answer: 'Yes. Page structure is planned around your offer. Separate pages are useful when they help customers understand distinct services, products or enquiry routes.',
      },
      {
        question: 'Can you include a quote-request form?',
        answer: 'Yes. We can include an enquiry form or scope a custom form for the information your team needs. The form requirements are confirmed before the project is quoted.',
      },
      {
        question: 'Do you offer support after the Boksburg website launches?',
        answer: 'Yes. Managed hosting, maintenance and technical support are available after launch. Eligible packages include the stated first-year hosting offer; renewal terms are explained on our hosting page.',
      },
    ],
  },
  'web-design-kempton-park': {
    location: 'Kempton Park',
    lastModified: '2026-12-11',
    areaServed: 'Kempton Park, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Kempton Park | Custom Website Development – SihleB',
    description: 'Responsive website design, custom development and hosting for Kempton Park businesses, from a Gauteng-based digital studio.',
    heading: 'Web design for Kempton Park businesses.',
    intro: 'Businesses in Kempton Park can use a well-planned website to explain their services, operating arrangements and next step to customers. SihleB designs and develops websites remotely, with technical support available after launch.',
    localPlanning: 'Kempton Park businesses in logistics, aviation-related supply, hospitality or professional services may need separate customer journeys: a commercial quote request is different from a guest enquiry or consultation. We can organise those routes and present confirmed operating, delivery and booking details without assuming a particular business model.',
    planningPoints: [
      'Separate business-to-business service requests from guest, customer or consultation enquiries.',
      'Publish confirmed transport, delivery, availability or appointment arrangements only.',
      'Use enquiry or booking functionality that fits the workflow you actually support.',
    ],
    projectNames: ['Travel Class SA', 'Eclipse Power Energy'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-boksburg', 'web-design-edenvale'],
    faqs: [
      {
        question: 'Can my Kempton Park website explain delivery or collection arrangements?',
        answer: 'Yes. We can make confirmed delivery, collection, appointment or service arrangements visible in the right place on your site.',
      },
      {
        question: 'Do you provide custom booking or enquiry functionality?',
        answer: 'We can scope booking or custom enquiry functionality after understanding the workflow, integrations and information the business needs to collect.',
      },
      {
        question: 'How do you work with Kempton Park businesses?',
        answer: 'SihleB is based in Gauteng and works remotely with businesses in Kempton Park. Project requirements, reviews and handover are handled directly with our team.',
      },
    ],
  },
  'web-design-germiston': {
    location: 'Germiston',
    lastModified: '2026-12-11',
    areaServed: 'Germiston, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Germiston | Custom Business Websites – SihleB',
    description: 'Professional web design and custom development for Germiston businesses, with hosting and ongoing maintenance options.',
    heading: 'Web design and development for Germiston.',
    intro: 'SihleB helps Germiston businesses present their services and capture enquiries through responsive, custom-designed websites. We work remotely from Gauteng and can continue supporting a website after it launches.',
    localPlanning: 'Germiston engineering, industrial, distribution and business-service companies may need to explain technical capabilities to procurement teams as well as provide a simple route for general enquiries. A well-structured site can keep those audiences distinct and make it easier to request relevant project information without publishing unsupported claims.',
    planningPoints: [
      'Describe engineering, distribution or industrial services in terms customers can verify.',
      'Route procurement, project quotes and general support to the right contact path.',
      'Keep operating areas, specifications and service details current.',
    ],
    projectNames: ['Siko Mining Services', 'Armstrong SVT', 'Eclipse Power Energy'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-boksburg', 'web-design-springs'],
    faqs: [
      {
        question: 'Can a Germiston business use its website to qualify enquiries?',
        answer: 'Yes. We can plan an enquiry form around the basic information your team needs to assess a request, while keeping the form usable on mobile devices.',
      },
      {
        question: 'Can you help update an existing Germiston business website?',
        answer: 'Yes. We can discuss a redesign or improvements to an existing site, then confirm the current platform, content and required functionality before quoting.',
      },
      {
        question: 'Are the Germiston portfolio examples local businesses?',
        answer: 'The project names shown are from SihleB’s wider portfolio and are not presented as Germiston-based clients.',
      },
    ],
  },
  'web-design-springs': {
    location: 'Springs',
    lastModified: '2026-12-11',
    areaServed: 'Springs, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Springs | Custom Business Websites – SihleB',
    description: 'Custom websites, development, hosting and maintenance for Springs businesses, provided remotely by SihleB in Gauteng.',
    heading: 'Web design for businesses in Springs.',
    intro: 'A useful business website makes it straightforward to understand what you offer and how to contact you. SihleB works remotely with Springs businesses to plan, design and develop websites around those needs.',
    localPlanning: 'Springs manufacturers, tradespeople, local SMEs and professional practices can use a website to make a varied offer easier to understand. For example, a manufacturer may need capability and product information, while a trade or professional service may prioritise coverage, consultation and quote requests. We shape the page around the actual service.',
    planningPoints: [
      'Explain which Springs and East Rand areas you serve without implying extra branches.',
      'Separate manufacturing or trade information from customer-facing service details.',
      'Choose quote, appointment or contact routes your team can respond to.',
    ],
    projectNames: ['Eclipse Power Energy', 'Siko Mining Services'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-germiston', 'web-design-brakpan'],
    faqs: [
      {
        question: 'Can SihleB work with a business that serves Springs and nearby towns?',
        answer: 'Yes. We can present the towns your business actually serves and keep this separate from any physical office address.',
      },
      {
        question: 'What if our current website does not generate useful enquiries?',
        answer: 'We can review the content, page structure and enquiry path, then scope changes or a redesign. Results depend on the wider offer and customer demand; no ranking or lead volume is guaranteed.',
      },
      {
        question: 'Can you maintain the website once it is live?',
        answer: 'Yes. Hosting and ongoing technical support are available. See the hosting and maintenance pages for package inclusions and renewal information.',
      },
    ],
  },
  'web-design-brakpan': {
    location: 'Brakpan',
    lastModified: '2026-12-11',
    areaServed: 'Brakpan, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Brakpan | Custom Website Development – SihleB',
    description: 'Web design and custom website development for Brakpan businesses, with practical enquiry, hosting and support options.',
    heading: 'Custom websites for Brakpan businesses.',
    intro: 'SihleB works remotely with Brakpan businesses to create websites that explain their services, answer common questions and help customers take the next step.',
    localPlanning: 'Brakpan trades, manufacturers, local businesses and professional services do not all need the same website. A trades business may need to clarify its call-out area and quote process; a manufacturer may need product or capability pages; a professional practice may need service and consultation information. We scope the right route rather than adding features by default.',
    planningPoints: [
      'Show customers what the service includes and how to request a quote or consultation.',
      'State confirmed Brakpan coverage, operating hours and contact methods.',
      'Add booking, payment or integration features only when the workflow calls for them.',
    ],
    projectNames: ['Lolly Beauty Bar', 'Travel Class SA'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-springs', 'web-design-benoni'],
    faqs: [
      {
        question: 'Can a Brakpan business start with a small website?',
        answer: 'Yes. The Essential package starts at R7,700 for up to five pages. We can confirm which pages are useful for your business before preparing a quote.',
      },
      {
        question: 'Can customers make a booking or send an enquiry online?',
        answer: 'Yes. Standard contact routes can be included, and booking or custom form requirements can be scoped to suit your workflow.',
      },
      {
        question: 'Are your services limited to Brakpan?',
        answer: 'No. SihleB is based in Gauteng and works remotely with businesses in Brakpan and throughout South Africa.',
      },
    ],
  },
  'web-design-edenvale': {
    location: 'Edenvale',
    lastModified: '2026-12-11',
    areaServed: 'Edenvale, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Edenvale | Custom Business Websites – SihleB',
    description: 'Website design, custom development and ongoing website care for Edenvale businesses, from a Gauteng-based studio.',
    heading: 'Website design for Edenvale businesses.',
    intro: 'SihleB works remotely with Edenvale businesses that need a new website, a considered redesign or custom functionality. We focus on clear service information, mobile usability and an enquiry route that fits the business.',
    localPlanning: 'Edenvale professional services, retailers, hospitality businesses and established SMEs may need different details above the fold: a service menu and consultation route, product information, or opening and booking details. If customers come from nearby Ekurhuleni or Johannesburg areas, we can describe confirmed coverage without implying an office in each one.',
    planningPoints: [
      'Present service menus, product details, opening times or booking information as relevant.',
      'Name nearby areas only when your team actually serves customers there.',
      'Give both local and remote customers a clear contact or quote route.',
    ],
    projectNames: ['Lolly Beauty Bar', 'NMAS Innovations'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-bedfordview', 'web-design-kempton-park'],
    faqs: [
      {
        question: 'Can my Edenvale website cover customers in nearby areas too?',
        answer: 'Yes. We can describe your confirmed coverage across Edenvale and nearby areas, while keeping your actual business address distinct.',
      },
      {
        question: 'Can I improve my website without rebuilding every page?',
        answer: 'Possibly. We first review the current site and identify what should remain, change or be rebuilt, then agree the scope before work starts.',
      },
      {
        question: 'Are websites built for mobile customers?',
        answer: 'Yes. Websites are designed to adapt to mobile, tablet and desktop layouts and are checked across key screen sizes before launch.',
      },
    ],
  },
  'web-design-bedfordview': {
    location: 'Bedfordview',
    lastModified: '2026-12-11',
    areaServed: 'Bedfordview, Ekurhuleni, Gauteng',
    group: 'Ekurhuleni towns',
    parentSlug: 'web-design-ekurhuleni',
    title: 'Web Design Bedfordview | Custom Website Development – SihleB',
    description: 'Custom web design and development for Bedfordview businesses, with managed hosting and technical support available.',
    heading: 'Web design and development in Bedfordview.',
    intro: 'SihleB helps Bedfordview businesses present their offer professionally online. From a focused company website to custom forms and integrations, each project is planned around the content and functionality the business needs.',
    localPlanning: 'Bedfordview professional practices, retailers, hospitality businesses and established SMEs can use a polished site to explain their offer and make next steps clear. For practices, that may mean verified credentials and appointment enquiries; for retail or hospitality, it may mean products, menus, hours or booking details supplied by the business.',
    planningPoints: [
      'Tailor the service, retail or hospitality pages to the relevant customer task.',
      'Publish only confirmed credentials, opening hours and availability.',
      'Make consultations, reservations or quote requests easy on mobile.',
    ],
    projectNames: ['NMAS Innovations', 'Lolly Beauty Bar'],
    relatedSlugs: ['web-design-ekurhuleni', 'web-design-edenvale', 'web-design-johannesburg'],
    faqs: [
      {
        question: 'Can you design a website for a Bedfordview professional practice?',
        answer: 'Yes. We can structure the practice’s services, verified credentials, common questions and contact route around the information its customers need.',
      },
      {
        question: 'Can the site support appointments or consultations?',
        answer: 'We can discuss appointment requests, booking tools or consultation forms and confirm the requirements and integrations before preparing a quote.',
      },
      {
        question: 'Does the Bedfordview page mean SihleB has a local office?',
        answer: 'No. SihleB is based in Gauteng and provides its services remotely. This page describes the area we serve, not an additional office.',
      },
    ],
  },
  'web-design-cape-town': {
    location: 'Cape Town',
    lastModified: '2026-12-11',
    areaServed: 'Cape Town, Western Cape',
    group: 'Western Cape',
    parentSlug: 'web-design-south-africa',
    title: 'Web Design Cape Town | Custom Website Development – SihleB',
    description: 'Professional website design, custom development, hosting and maintenance for Cape Town businesses, delivered remotely from Gauteng.',
    heading: 'Web design for Cape Town businesses.',
    intro: 'SihleB works remotely with Cape Town businesses to design and develop custom business websites, online stores and web applications. We are based in Gauteng and provide hosting and technical support after launch.',
    localPlanning: 'Cape Town hospitality, creative, professional-service and retail businesses may serve a particular neighbourhood, the wider metro or customers nationwide. A visitor may need location and booking details, while an online retailer may need product, delivery and checkout information. We prioritise the journey that matches the actual offer.',
    planningPoints: [
      'Use CBD or suburb coverage only where it reflects the service you provide.',
      'Present confirmed guest, delivery, booking or site-visit arrangements.',
      'Keep product, service and contact information useful to local and remote customers.',
    ],
    projectNames: ['Lolly Beauty Bar', 'Travel Class SA', 'Armstrong SVT'],
    relatedSlugs: ['web-design-south-africa', 'web-design-durban', 'web-design-gqeberha'],
    faqs: [
      {
        question: 'Does SihleB have an office in Cape Town?',
        answer: 'SihleB is based in Gauteng and works remotely with Cape Town businesses. This page is about service coverage and does not claim a Cape Town office.',
      },
      {
        question: 'Can you build an online store for a Cape Town retailer?',
        answer: 'Yes. E-commerce projects can include product and category pages, checkout planning and payment integrations. We agree the platform and requirements before quoting.',
      },
      {
        question: 'How do remote website reviews work?',
        answer: 'We share the agreed design and development work for review, collect feedback directly and confirm approvals at the planned project stages.',
      },
    ],
  },
  'web-design-durban': {
    location: 'Durban / eThekwini',
    lastModified: '2026-12-11',
    areaServed: 'Durban, eThekwini, KwaZulu-Natal',
    group: 'KwaZulu-Natal',
    parentSlug: 'web-design-south-africa',
    title: 'Web Design Durban | Custom Website Development – SihleB',
    description: 'Website design and custom development for Durban and eThekwini businesses, with hosting and ongoing technical support.',
    heading: 'Web design for Durban and eThekwini businesses.',
    intro: 'SihleB works remotely with businesses in Durban and across eThekwini. We design custom websites, online stores and web applications, with managed hosting and ongoing technical support available.',
    localPlanning: 'Durban and eThekwini businesses in hospitality, logistics, retail or professional services may have different coverage and fulfilment arrangements. The website can make delivery or service-call boundaries clear, give guests or customers the right enquiry path, and explain products or services without implying that SihleB operates a Durban office.',
    planningPoints: [
      'State where deliveries, site visits or appointments are genuinely available.',
      'Organise hospitality, retail, logistics or professional-service information for its audience.',
      'Choose contact and quote routes your team can reliably manage.',
    ],
    projectNames: ['Eclipse Power Energy', 'Travel Class SA', 'Lolly Beauty Bar'],
    relatedSlugs: ['web-design-south-africa', 'web-design-cape-town', 'web-design-gqeberha'],
    faqs: [
      {
        question: 'Can you serve a business anywhere in eThekwini?',
        answer: 'SihleB works remotely with businesses in Durban and across eThekwini. The website can describe the particular areas your business serves, as confirmed by you.',
      },
      {
        question: 'Can a website explain delivery or service-call coverage?',
        answer: 'Yes. Confirmed delivery zones, service-call areas and related conditions can be presented clearly so customers know what to expect.',
      },
      {
        question: 'Do you provide local hosting in Durban?',
        answer: 'We offer managed website hosting and technical support; this page does not claim a Durban data centre or physical office. Package and renewal details are on our hosting page.',
      },
    ],
  },
  'web-design-gqeberha': {
    location: 'Gqeberha / Nelson Mandela Bay',
    lastModified: '2026-12-11',
    areaServed: 'Gqeberha, Nelson Mandela Bay, Eastern Cape',
    group: 'Eastern Cape',
    parentSlug: 'web-design-south-africa',
    title: 'Web Design Gqeberha | Custom Website Development – SihleB',
    description: 'Custom web design, development and website care for Gqeberha and Nelson Mandela Bay businesses, provided remotely.',
    heading: 'Web design for Gqeberha and Nelson Mandela Bay.',
    intro: 'SihleB works remotely with businesses in Gqeberha and Nelson Mandela Bay. We design and develop business websites that explain services clearly, support enquiries and can include custom functionality where the project calls for it.',
    localPlanning: 'Gqeberha manufacturers, local SMEs and service providers may need to explain whether they serve only a nearby customer base or take enquiries from across Nelson Mandela Bay and elsewhere in the Eastern Cape. Clear capability, service-area and delivery information helps visitors assess fit before they contact the business.',
    planningPoints: [
      'Name the Nelson Mandela Bay areas your team confirms it serves.',
      'Keep manufacturing or service capabilities distinct from delivery conditions.',
      'Offer a quote or enquiry form that collects useful project details.',
    ],
    projectNames: ['Armstrong SVT', 'Eclipse Power Energy', 'Siko Mining Services'],
    relatedSlugs: ['web-design-south-africa', 'web-design-durban', 'web-design-bloemfontein'],
    faqs: [
      {
        question: 'Can you build a website for a business serving Nelson Mandela Bay?',
        answer: 'Yes. We can plan the site around your services and the specific areas you confirm that your business covers.',
      },
      {
        question: 'Can my site take enquiries from customers outside Gqeberha?',
        answer: 'Yes. An enquiry form can collect the details your team needs, including a customer’s location where that is relevant to your service.',
      },
      {
        question: 'Is SihleB located in the Eastern Cape?',
        answer: 'SihleB is based in Gauteng and serves Gqeberha and Nelson Mandela Bay remotely; no Eastern Cape office is claimed.',
      },
    ],
  },
  'web-design-bloemfontein': {
    location: 'Bloemfontein / Mangaung',
    lastModified: '2026-12-11',
    areaServed: 'Bloemfontein, Mangaung, Free State',
    group: 'Free State',
    parentSlug: 'web-design-south-africa',
    title: 'Web Design Bloemfontein | Custom Website Development – SihleB',
    description: 'Website design, custom development, hosting and maintenance for Bloemfontein and Mangaung businesses, delivered remotely.',
    heading: 'Web design for Bloemfontein and Mangaung businesses.',
    intro: 'SihleB works remotely with businesses in Bloemfontein and Mangaung. We build custom business websites, online stores and web applications, and can continue providing hosting and technical support after launch.',
    localPlanning: 'Bloemfontein professional services, retailers, trades and growing businesses may serve customers throughout Mangaung or take work from elsewhere in the Free State. A website should make that coverage clear and give visitors a suitable route to ask for a consultation, product detail or quote.',
    planningPoints: [
      'Distinguish Bloemfontein coverage from any wider Mangaung or Free State service area.',
      'Organise professional, retail, trade or service information around visitor needs.',
      'Provide clear contact details and a form suited to the kind of enquiry.',
    ],
    projectNames: ['Travel Class SA', 'NMAS Innovations', 'Lolly Beauty Bar'],
    relatedSlugs: ['web-design-south-africa', 'web-design-gqeberha', 'web-design-durban'],
    faqs: [
      {
        question: 'Do you work with businesses throughout Mangaung?',
        answer: 'Yes. SihleB works remotely with businesses in Bloemfontein and Mangaung. We can help your website explain the specific locations your business serves.',
      },
      {
        question: 'Can you help an established business replace an outdated website?',
        answer: 'Yes. We can review the existing website, discuss what should change and scope a redesign around your current services, content and functionality needs.',
      },
      {
        question: 'Are there separate hosting or support fees?',
        answer: 'Eligible website packages include 12 months of managed hosting. Hosting renews at R149.99 per month after that period; other maintenance or support requirements are discussed and quoted separately.',
      },
    ],
  },
} as const satisfies Record<string, LocationPage>

export type LocationSlug = keyof typeof locationPages

export const NOINDEX_LOCATION_SLUGS = [
  'web-design-benoni',
  'web-design-boksburg',
  'web-design-kempton-park',
  'web-design-germiston',
  'web-design-springs',
  'web-design-brakpan',
  'web-design-edenvale',
  'web-design-bedfordview',
] as const satisfies readonly LocationSlug[]

const noindexLocationSlugs = new Set<string>(NOINDEX_LOCATION_SLUGS)

export function isLocationPageIndexable(slug: LocationSlug) {
  return !noindexLocationSlugs.has(slug)
}

export function getLocationPageRobots(slug: LocationSlug) {
  return { index: isLocationPageIndexable(slug), follow: true }
}

export function getLocationPageSlugs(): LocationSlug[] {
  return Object.keys(locationPages) as LocationSlug[]
}

export function getIndexableLocationPageSlugs(): LocationSlug[] {
  return getLocationPageSlugs().filter(isLocationPageIndexable)
}
