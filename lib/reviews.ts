export type Review = {
  id: string
  name: string
  rating: number
  text: string
  source: 'google'
  sourceUrl?: string
  approved: boolean
}

export const reviews: Review[] = [
  {
    id: 'cerato-kia',
    name: 'Cerato Kia',
    rating: 5,
    text: 'Big thanks to SihleB Digital Studio for building and hosting my website! The Next.js design makes everything super fast and smooth on mobile, which my customers love. Whenever I need help or have a quick question, their support team gets back to me right away. Great service from start to finish.',
    source: 'google',
    sourceUrl: 'https://www.google.com/maps/contrib/112822725102216966942/reviews?hl=en-GB',
    approved: true,
  },
  {
    id: 'r350-project',
    name: 'R350 Project',
    rating: 5,
    text: 'Great service from SihleB Digital Studio. They got my website up and running without any stress, kept me updated the whole way, and delivered exactly what they promised. Worth every cent.',
    source: 'google',
    approved: true,
  },
  {
    id: 'napstar',
    name: 'Napstar',
    rating: 5,
    text: 'Great experience with SihleB Digital Studio! Very professional, creative, and easy to work with. Highly recommended.',
    source: 'google',
    approved: true,
  },
  {
    id: 'brown-dash',
    name: 'Brown Dash',
    rating: 5,
    text: 'I highly recommend SihleB Digital Studio to anyone looking for affordable, reliable web design and hosting services. Excellent value for money and great customer service!',
    source: 'google',
    approved: true,
  },
  {
    id: 'usavedme',
    name: 'UsavedMe',
    rating: 5,
    text: 'My website is up and running at a reasonable price.',
    source: 'google',
    approved: true,
  },
]

export const approvedReviews = reviews.filter(review => review.approved)
