// Everyone who covered us. `href` is the article itself.
// Only outlets with an `href` are shown on the site (see LINKED below). To show one of the others,
// paste its article address as `href`.
export const PRESS = [
  { id: 'yourstory', name: 'YourStory', href: 'https://yourstory.com/2026/09/yaa-creations-namakkal-software-startup-rs-1-5-crore-revenue' },
  { id: 'toi', name: 'The Times of India', href: 'https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms' },
  { id: 'et', name: 'The Economic Times', href: 'https://economictimes.indiatimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms' },
  { id: 'goodreturns', name: 'Goodreturns', href: 'https://tamil.goodreturns.in/news/from-farmer-s-family-to-global-business-namakkal-man-builds-software-firm-with-26-employees-084883.html' },
  { id: 'oneindia', name: 'Oneindia', href: 'https://kannada.oneindia.com/news/india/farmers-son-eswaran-arumugam-builds-rs-1-5-crore-software-company-after-quitting-9-year-it-job-474407.html' },
  { id: 'readprism', name: 'readPrism', href: 'https://www.readprism.news/story/6e896769-8be1-4eaa-b85a-1812bba44dc2' },
  { id: 'kranti', name: 'Capital Kranti', href: 'https://www.capitalkranti.co.in/en/news/live-7122579b63ea' },
  { id: 'moneycontrol', name: 'Moneycontrol' },
  { id: 'msn', name: 'MSN' },
  { id: 'dailyhunt', name: 'Dailyhunt' },
  { id: 'money9', name: 'Money9' },
  { id: 'foxdaily', name: 'The Fox Daily' },
  { id: 'dakshin', name: 'Dakshin News' },
  { id: 'pinnacle', name: 'Daily Pinnacle' },
];

/** The outlets whose article we can link to: the ones the site shows. */
export const LINKED = PRESS.filter(({ href }) => href);
