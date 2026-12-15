// The five products, shared by the Home page and the Products page.
// Texts and pictures follow our own Google Play and App Store listings; screenshots are in public/apps/.
import SHOTS from '@/components/appShots.json';

export { SHOTS };

const play = (id) => `https://play.google.com/store/apps/details?id=${id}`;
const apple = (name, id) => `https://apps.apple.com/in/app/${name}/id${id}`;

export const PRODUCTS = [
  {
    slug: 'yaaconnect', name: 'YaaConnect', kind: 'HR software', hook: 'Where AI meets HR',
    link: 'https://yaaconnect.com/', linkText: 'Visit yaaconnect.com',
    apps: [
      {
        id: 'yaaconnect', tab: 'YaaConnect', name: 'YaaConnect',
        summary: 'Everyday HR in one place, for startups, small businesses and enterprises.',
        features: ['Geo-fenced check-in, breaks and working hours', 'Leave requests and approvals', 'Payroll and salary slips linked to attendance', 'Profiles, roles, performance and reports'],
        play: play('com.yaaconnect'), apple: apple('yaaconnect', '6759387397'),
      },
      {
        id: 'yaaconnectfr', tab: 'YaaConnect FR', name: 'YaaConnect FR',
        summary: 'Face-recognition attendance for teams and campuses.',
        features: ['Liveness-verified face check-in', 'One-tap login, break, lunch and logout', 'Shared terminal locked to your attendance location', 'Syncs with your organisation’s YaaConnect portal'],
        play: play('com.yaaconnectfr'), apple: apple('yaaconnectfr', '6759154572'),
      },
    ],
  },
  {
    slug: 'docmotez', name: 'DocMotez', kind: 'Healthcare', hook: 'Your trusted clinical partner',
    link: 'https://www.docmotez.com/', linkText: 'Visit docmotez.com',
    apps: [
      {
        id: 'docmotez-patient', tab: 'Patient app', name: 'DocMotez Patient',
        summary: 'Find a doctor, book a visit and keep your health records on your phone.',
        features: ['Easy appointment scheduling', 'Video and chat consultations', 'Reminders for medicines and appointments', 'Medical history, records and vitals'],
        play: play('com.docmotez.patient'), apple: apple('docmotez-patient', '6737776631'),
      },
      {
        id: 'docmotez-doctor', tab: 'Doctor app', name: 'DocMotez Doctor',
        summary: 'Run consultations and stay connected with your patients.',
        features: ['Appointments and schedules', 'High-quality video consultations', 'Patient medical history and records', 'Prescriptions sent to the patient’s phone'],
        play: play('com.docmotez.doctor'), apple: apple('docmotez-doctor', '6738863082'),
      },
    ],
  },
  {
    slug: 'aarudam', name: 'Aarudam AI', kind: 'Lifestyle', hook: 'Ancient astrology meets AI',
    link: 'https://aarudamai.com/', linkText: 'Visit aarudamai.com',
    apps: [
      {
        id: 'aarudam', name: 'Aarudam AI',
        summary: 'Personalised Vedic astrology and numerology guidance, in Tamil and English.',
        features: ['Raasi, Nakshatra and birth chart readings', 'Daily horoscope with auspicious times and Rahu Kalam', 'Ask the AI astrologer a question', 'Guidance on relationships, career and growth'],
        play: play('com.aarudamai'),
        more: [
          { src: '/products/aarudam-chart.jpg', width: 600, height: 1308, alt: 'Aarudam AI birth chart screen' },
          { src: '/products/aarudam-match.jpg', width: 600, height: 1364, alt: 'Aarudam AI compatibility screen' },
        ],
      },
    ],
  },
  {
    slug: 'docdentq', name: 'Doc DentQ', kind: 'Dental clinics', hook: 'Your dental clinic on your phone',
    apps: [
      {
        id: 'docdentq', name: 'Doc DentQ',
        summary: 'A simple app for running a dental clinic, for doctors, receptionists, nurses and pharmacists.',
        features: ['Appointments and patient and family records', 'X-ray uploads and treatment progress', 'Video consultations, prescriptions and pharmacy', 'Bills, payment tracking and role-based access'],
        play: play('com.docdentq'),
        more: [{ src: '/products/docdentq.jpg', width: 1920, height: 912, alt: 'Doc DentQ appointments screen on the web' }],
      },
    ],
  },
  {
    slug: 'turfylock', name: 'TurfyLock', kind: 'Sports', hook: 'Find your turf, lock your slot',
    link: 'https://turfylock.com/', linkText: 'Visit turfylock.com',
    apps: [
      {
        id: 'turfylock', name: 'TurfyLock',
        summary: 'Find and book turfs and courts near you.',
        features: ['Nearby turfs with pictures and prices', 'Live slot availability and instant booking', 'Secure online payments', 'Booking history, reminders and easy cancellation'],
        play: play('com.turfylock.app'), apple: apple('turfylock', '6768911020'),
      },
    ],
  },
];
