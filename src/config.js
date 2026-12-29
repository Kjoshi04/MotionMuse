export const site = {
  brand: 'MOTION MUSE',
  email: 'motionmuse.co@gmail.com',
  instagram: 'https://www.instagram.com/themotionmuse.co/',
  appsScriptUrl: 'https://script.google.com/macros/s/AKfycbzFyC4WcLABIo3Us0rgzu4yonvb_GXn5WoHSgn1yXVOdLIBNSzj-GSjkLOwXI9dSHq_/exec', // Paste the deployed Google Apps Script web app URL here.
};

// Add the two supplied video files at these paths and set available: true.
// Add the remaining three project details and video paths when those assets arrive.
export const projects = [
  { title: 'Hair Serum', category: 'AI UGC Advertisement', description: 'Authentic creator content', tone: 'rose', video: '/video%201.mp4', thumbnail: '/video%201%20thumbnail.png', available: true, number: '01' },
  { title: 'Energy Fuel', category: 'Product Ad', description: 'Energy drink product commercial', tone: 'silver', video: '/video%202.mp4', thumbnail: '/video%202%20thumbnail.png', available: true, number: '02' },
  { title: 'Fragrance Product Ad', category: 'Product Ad', description: 'Cinematic fragrance campaign', tone: 'lavender', video: '/video%203.mp4', thumbnail: '/video%203%20thumbnail.png', available: true, number: '03' },
  { title: 'Everyday Ritual', category: 'Creative Ad', description: 'Short-form lifestyle brand creative', tone: 'amber', video: '/video%204.mp4', thumbnail: '/video%204%20thumbnail.png', available: true, number: '04' },
  { title: 'Skincare Product Ad', category: 'Product Ad', description: 'Premium skincare product commercial', tone: 'blue', video: '/video%205.mp4', thumbnail: '/video%205%20thumbnail.png', available: true, number: '05' },
  { title: 'Dragon Fruit Bounce', category: 'Instagram Carousel', description: 'Five-slide skincare campaign for social media.', tone: 'rose', type: 'carousel', thumbnail: '/Post/1.png', slides: ['/Post/1.png', '/Post/2.png', '/Post/3.png', '/Post/4.png', '/Post/5.png'], available: true, number: '06' },
];

export const services = [
  ['01', 'AI UGC VIDEOS', 'Creator-style videos for product demos, unboxings and authentic-feeling reviews.'],
  ['02', 'PRODUCT ADS', 'Product-led ads that make the product, its details and benefits the focus.'],
  ['03', 'CREATIVE ADS', 'Concept-driven visual ads built around a memorable idea and brand story.'],
  ['04', 'SOCIAL MEDIA POSTS', 'Polished static posts, carousels and short motion content for social platforms.'],
];

export const industries = ['Beauty & Skincare', 'Haircare', 'Fashion', 'Lifestyle', 'Wellness', 'E-commerce', 'Personal Care'];
