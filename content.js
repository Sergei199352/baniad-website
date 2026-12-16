// Use complete links, including https:// or mailto:
const contacts = {
  'Facebook Messenger': '',
  LINE: '',
  TikTok: '',
  WhatsApp: '',
  Email: ''
};

// For each field use { th: '...', en: '...' }. Shared values can be strings.
const listings = [
  { name: '', breed: '', age: '', weight: '', availability: '', price: '', image: '' },
  { name: '', breed: '', age: '', weight: '', availability: '', price: '', image: '' },
  { name: '', breed: '', age: '', weight: '', availability: '', price: '', image: '' }
];

const translations = {
  th: {
    skip: 'ข้ามไปยังเนื้อหา', logo: 'โลโก้', name: '[ชื่อฟาร์ม]', home: 'หน้าแรก',
    about: 'เกี่ยวกับฟาร์ม', catalogue: 'รายการไก่', contact: 'ติดต่อเรา',
    welcome: 'ยินดีต้อนรับสู่', intro: '[ข้อความแนะนำฟาร์มไก่สั้น ๆ]', browse: 'ดูรายการไก่',
    cover: 'พื้นที่สำหรับรูปฟาร์ม', description: '[เพิ่มเรื่องราวของฟาร์ม สายพันธุ์ไก่ที่เลี้ยง และวิธีการดูแลที่นี่]',
    photo: 'พื้นที่สำหรับรูปไก่', chicken: 'ชื่อไก่', breed: 'สายพันธุ์', age: 'อายุ',
    weight: 'น้ำหนัก', availability: 'สถานะ', price: 'ราคา', pending: 'รอเพิ่มข้อมูล', email: 'อีเมล'
  },
  en: {
    skip: 'Skip to content', logo: 'Logo', name: '[Farm name]', home: 'Home',
    about: 'About the farm', catalogue: 'Chickens', contact: 'Contact us',
    welcome: 'Welcome to', intro: '[Short introduction to the chicken farm]', browse: 'View chickens',
    cover: 'Farm photo placeholder', description: '[Add the farm’s story, the breeds raised and how the chickens are cared for here.]',
    photo: 'Chicken photo placeholder', chicken: 'Chicken name', breed: 'Breed', age: 'Age',
    weight: 'Weight', availability: 'Availability', price: 'Price', pending: 'Details pending', email: 'Email'
  }
};
