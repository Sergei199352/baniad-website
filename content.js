// Add verified HTTPS links here.
const contacts = { Facebook: '', LINE: '' };

// Farm-wide details. Individual listings can override these values.
const farmBreed = { th: 'พม่าหัวจุกแม่สะเรียง', en: 'Mae Sariang Burmese crested chicken' };
const saleWeight = { th: '2.5 กก. ขึ้นไป', en: '2.5 kg and up' };

const listings = [
  { image: './images/bird-8.jpg', alt: { th: 'ไก่คอแดงหางดำบนพื้นหญ้า', en: 'Red-necked chicken with a black tail on grass' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-3.jpg', alt: { th: 'ไก่สีดำคอสีทอง', en: 'Black chicken with golden neck feathers' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-10.jpg', alt: { th: 'ไก่สีน้ำตาลแดงบนพื้นหญ้า', en: 'Chestnut chicken standing on grass' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-14.jpg', alt: { th: 'ไก่สีขาวคอสีน้ำตาลอ่อน', en: 'White chicken with a buff neck' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-9.jpg', alt: { th: 'ไก่สีดำหางยาวบนพื้นหญ้า', en: 'Long-tailed black chicken on grass' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-1.jpg', alt: { th: 'ไก่สีน้ำตาลคอสีส้ม', en: 'Brown chicken with an orange neck' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-2.jpg', alt: { th: 'ไก่สีครีมหางดำ', en: 'Cream and black chicken with a curved tail' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-11.jpg', alt: { th: 'ไก่สีดำขนปีกสีเขียวเหลือบ', en: 'Black chicken with iridescent green wings' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-5.jpg', alt: { th: 'ไก่สีน้ำตาลลายกระ', en: 'Speckled brown chicken' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-7.jpg', alt: { th: 'ไก่คอสีส้มปีกสีดำ', en: 'Orange-necked chicken with black wings' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-6.jpg', alt: { th: 'ไก่คอยาวสีเข้ม', en: 'Long-necked dark chicken' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-15.jpg', alt: { th: 'ไก่สีน้ำตาลอ่อนขนลาย', en: 'Light brown chicken with patterned feathers' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-4.jpg', alt: { th: 'ไก่สีน้ำตาลปีกสีเทา', en: 'Brown chicken with grey wings' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-12.jpg', alt: { th: 'ไก่สีน้ำตาลเข้ม', en: 'Dark brown chicken' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-13.jpg', alt: { th: 'ไก่สีดำแต้มขาว', en: 'Black chicken with white markings' }, age: '', weight: '', availability: '', price: '' },
  { image: './images/bird-0.jpg', alt: { th: 'ไก่สีขาวหางยาวยืนริมรั้ว', en: 'Long-tailed white chicken by a fence' }, age: '', weight: '', availability: '', price: '' }
];

const translations = {
  th: {
    skip: 'ข้ามไปยังเนื้อหา', logo: 'โลโก้', name: 'บรรหยัด ฟาร์ม', home: 'หน้าแรก',
    about: 'เกี่ยวกับฟาร์ม', catalogue: 'ไก่มีชีวิตที่จำหน่าย', contact: 'ติดต่อเรา',
    enquire: 'สอบถามราคาและไก่ที่มีจำหน่าย',
    welcome: 'ยินดีต้อนรับสู่', intro: 'ไก่สายพันธุ์พม่าหัวจุกแม่สะเรียง จำหน่ายปลีก', browse: 'ดูไก่มีชีวิตที่จำหน่าย',
    cover: 'ไก่สีขาวหางยาวยืนริมรั้ว', prev: 'ภาพก่อนหน้า', next: 'ภาพถัดไป', close: 'ปิด', description: 'บรรหยัด ฟาร์ม จำหน่ายปลีกไก่สายพันธุ์พม่าหัวจุกแม่สะเรียง น้ำหนักตั้งแต่ 2.5 กิโลกรัมขึ้นไป',
    photo: 'พื้นที่สำหรับรูปไก่', chicken: 'ไก่หมายเลข', ask: 'สอบถาม', breed: 'สายพันธุ์', age: 'อายุ',
    weight: 'น้ำหนัก', availability: 'สถานะ', price: 'ราคา', pending: 'รอเพิ่มข้อมูล', email: 'อีเมล'
  },
  en: {
    skip: 'Skip to content', logo: 'Logo', name: 'Baniad Farm', home: 'Home',
    about: 'About the farm', catalogue: 'Live chickens for sale', contact: 'Contact us',
    enquire: 'Ask about price and availability',
    welcome: 'Welcome to', intro: 'Mae Sariang Burmese crested chickens for retail sale', browse: 'View live chickens',
    cover: 'Long-tailed white chicken by a fence', prev: 'Previous photo', next: 'Next photo', close: 'Close', description: 'Baniad Farm sells Mae Sariang Burmese crested chickens weighing 2.5 kg and up to retail customers.',
    photo: 'Chicken photo placeholder', chicken: 'Chicken', ask: 'Enquire', breed: 'Breed', age: 'Age',
    weight: 'Weight', availability: 'Availability', price: 'Price', pending: 'Details pending', email: 'Email'
  }
};
