// Add verified HTTPS links here.
const contacts = { Facebook: '', LINE: '' };

const listings = [
  {
    photos: [
      [8, 'ไก่คอแดงหางดำบนพื้นหญ้า', 'Red-necked chicken with a black tail on grass'],
      [3, 'ไก่สีดำคอสีทอง', 'Black chicken with golden neck feathers'],
      [10, 'ไก่สีน้ำตาลแดงบนพื้นหญ้า', 'Chestnut chicken standing on grass'],
      [14, 'ไก่สีขาวคอสีน้ำตาลอ่อน', 'White chicken with a buff neck'],
      [9, 'ไก่สีดำหางยาวบนพื้นหญ้า', 'Long-tailed black chicken on grass'],
      [1, 'ไก่สีน้ำตาลคอสีส้ม', 'Brown chicken with an orange neck'],
      [2, 'ไก่สีครีมหางดำ', 'Cream and black chicken with a curved tail'],
      [11, 'ไก่สีดำขนปีกสีเขียวเหลือบ', 'Black chicken with iridescent green wings'],
      [5, 'ไก่สีน้ำตาลลายกระ', 'Speckled brown chicken'],
      [7, 'ไก่คอสีส้มปีกสีดำ', 'Orange-necked chicken with black wings'],
      [6, 'ไก่คอยาวสีเข้ม', 'Long-necked dark chicken'],
      [15, 'ไก่สีน้ำตาลอ่อนขนลาย', 'Light brown chicken with patterned feathers'],
      [4, 'ไก่สีน้ำตาลปีกสีเทา', 'Brown chicken with grey wings'],
      [12, 'ไก่สีน้ำตาลเข้ม', 'Dark brown chicken'],
      [13, 'ไก่สีดำแต้มขาว', 'Black chicken with white markings']
    ].map(([id, th, en]) => ({ src: './images/bird-' + id + '.jpg', th, en })),
    breed: { th: 'พม่าหัวจุกแม่สะเรียง', en: 'Mae Sariang Burmese crested chicken' },
    weight: { th: '2.5 กก. ขึ้นไป', en: '2.5 kg and up' }
  }
];

const translations = {
  th: {
    skip: 'ข้ามไปยังเนื้อหา', logo: 'โลโก้', name: 'บรรหยัด ฟาร์ม', home: 'หน้าแรก',
    about: 'เกี่ยวกับฟาร์ม', catalogue: 'ไก่มีชีวิตที่จำหน่าย', contact: 'ติดต่อเรา',
    enquire: 'สอบถามราคาและไก่ที่มีจำหน่าย',
    welcome: 'ยินดีต้อนรับสู่', intro: 'ไก่สายพันธุ์พม่าหัวจุกแม่สะเรียง จำหน่ายปลีก', browse: 'ดูไก่มีชีวิตที่จำหน่าย',
    cover: 'ไก่สีขาวหางยาวยืนริมรั้ว', prev: 'ภาพก่อนหน้า', next: 'ภาพถัดไป', close: 'ปิด', description: 'บรรหยัด ฟาร์ม จำหน่ายปลีกไก่สายพันธุ์พม่าหัวจุกแม่สะเรียง น้ำหนักตั้งแต่ 2.5 กิโลกรัมขึ้นไป',
    photo: 'พื้นที่สำหรับรูปไก่', chicken: 'ชื่อไก่', breed: 'สายพันธุ์', age: 'อายุ',
    weight: 'น้ำหนัก', availability: 'สถานะ', price: 'ราคา', pending: 'รอเพิ่มข้อมูล', email: 'อีเมล'
  },
  en: {
    skip: 'Skip to content', logo: 'Logo', name: 'Baniad Farm', home: 'Home',
    about: 'About the farm', catalogue: 'Live chickens for sale', contact: 'Contact us',
    enquire: 'Ask about price and availability',
    welcome: 'Welcome to', intro: 'Mae Sariang Burmese crested chickens for retail sale', browse: 'View live chickens',
    cover: 'Long-tailed white chicken by a fence', prev: 'Previous photo', next: 'Next photo', close: 'Close', description: 'Baniad Farm sells Mae Sariang Burmese crested chickens weighing 2.5 kg and up to retail customers.',
    photo: 'Chicken photo placeholder', chicken: 'Chicken name', breed: 'Breed', age: 'Age',
    weight: 'Weight', availability: 'Availability', price: 'Price', pending: 'Details pending', email: 'Email'
  }
};
