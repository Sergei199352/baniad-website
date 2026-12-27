const contacts = {
  messenger: ['https://m.me/banyd.promthet', 'banyd.promthet'],
  email: ['mailto:bungud556677@gmail.com', 'bungud556677@gmail.com'],
  line: ['https://line.me/R/nv/addFriends', '0800036049'],
  phone: ['tel:+66800036049', '+66 80 003 6049']
};

const crested = { th: 'พม่าหัวจุกแม่สะเรียง', en: 'Mae Sariang Burmese crested chicken' };
const sold = { th: 'ขายแล้ว', en: 'Sold' };
const available = { th: 'ยังมีจำหน่าย', en: 'Available' };
const hen = { th: 'แม่พันธุ์หลักของฟาร์ม', en: 'Main breeding hen' };
const maLor = { th: 'พม่าม้าล่อ', en: 'Burmese Ma Lor' };
const kg = weight => ({ th: weight + ' กก.', en: weight + ' kg' });

// Form order matches card numbers, including the blank seventh response.
const listings = [
  { image: './images/bird-8.jpg', alt: { th: 'ไก่คอแดงหางดำบนพื้นหญ้า', en: 'Red-necked chicken with a black tail on grass' }, breed: crested, weight: kg(2.7), availability: sold },
  { image: './images/bird-3.jpg', alt: { th: 'ไก่สีดำคอสีทอง', en: 'Black chicken with golden neck feathers' }, breed: crested, weight: kg(2.6), availability: sold },
  { image: './images/bird-10.jpg', alt: { th: 'ไก่สีน้ำตาลแดงบนพื้นหญ้า', en: 'Chestnut chicken standing on grass' }, breed: { th: 'ไก่เชิง ทุบหลัง ตีตัว', en: 'Choeng (back and body strikes)' }, weight: kg(2.6), availability: available },
  { image: './images/bird-14.jpg', alt: { th: 'ไก่สีขาวคอสีน้ำตาลอ่อน', en: 'White chicken with a buff neck' }, breed: maLor, weight: kg(2.8), availability: { th: 'พ่อพันธุ์', en: 'Breeding rooster' } },
  { image: './images/bird-9.jpg', alt: { th: 'ไก่สีดำหางยาวบนพื้นหญ้า', en: 'Long-tailed black chicken on grass' }, breed: { th: 'พม่าหัวจุกแม่สลิ่ม', en: 'Mae Salim Burmese crested chicken' }, availability: available },
  { image: './images/bird-1.jpg', alt: { th: 'ไก่สีน้ำตาลคอสีส้ม', en: 'Brown chicken with an orange neck' }, breed: { th: 'พม่าเชิง', en: 'Burmese Choeng' }, availability: { th: 'พ่อพันธุ์หลักของฟาร์ม', en: 'Main breeding rooster' } },
  { image: './images/bird-2.jpg', alt: { th: 'ไก่สีครีมหางดำ', en: 'Cream and black chicken with a curved tail' } },
  { image: './images/bird-11.jpg', alt: { th: 'ไก่สีดำขนปีกสีเขียวเหลือบ', en: 'Black chicken with iridescent green wings' }, breed: { th: 'พม่าหัวจุก', en: 'Burmese crested chicken' }, weight: kg(2.5), availability: available },
  { image: './images/bird-5.jpg', alt: { th: 'ไก่สีน้ำตาลลายกระ', en: 'Speckled brown chicken' }, breed: crested, availability: hen },
  { image: './images/bird-7.jpg', alt: { th: 'ไก่คอสีส้มปีกสีดำ', en: 'Orange-necked chicken with black wings' }, breed: crested, availability: hen },
  { image: './images/bird-6.jpg', alt: { th: 'ไก่คอยาวสีเข้ม', en: 'Long-necked dark chicken' }, breed: crested, availability: hen },
  { image: './images/bird-15.jpg', alt: { th: 'ไก่สีน้ำตาลอ่อนขนลาย', en: 'Light brown chicken with patterned feathers' }, breed: crested, availability: hen },
  { image: './images/bird-4.jpg', alt: { th: 'ไก่สีน้ำตาลปีกสีเทา', en: 'Brown chicken with grey wings' }, breed: { th: 'ไก่สามสาย', en: 'Three-way cross' }, availability: hen },
  { image: './images/bird-12.jpg', alt: { th: 'ไก่สีน้ำตาลเข้ม', en: 'Dark brown chicken' }, breed: { th: 'พม่าหัวจุกแม่สะเรียง สไตล์ม้าล่อ', en: 'Mae Sariang Burmese crested chicken (Ma Lor style)' } },
  { image: './images/bird-13.jpg', alt: { th: 'ไก่สีดำแต้มขาว', en: 'Black chicken with white markings' }, breed: crested, availability: available },
  { image: './images/bird-0.jpg', alt: { th: 'ไก่สีขาวหางยาวยืนริมรั้ว', en: 'Long-tailed white chicken by a fence' } }
];

const translations = {
  th: {
    skip: 'ข้ามไปยังเนื้อหา', logo: 'โลโก้', name: 'บรรหยัดฟาร์ม', home: 'หน้าแรก',
    about: 'เกี่ยวกับฟาร์ม', catalogue: 'ไก่ในฟาร์ม', contact: 'ติดต่อเรา',
    enquire: 'สอบถามราคาและไก่ที่มีจำหน่าย',
    welcome: 'ยินดีต้อนรับสู่', intro: 'ไก่สายพันธุ์พม่าหัวจุกแม่สะเรียง จำหน่ายปลีก', browse: 'ดูไก่ในฟาร์ม',
    cover: 'ไก่สีขาวหางยาวยืนริมรั้ว', prev: 'ภาพก่อนหน้า', next: 'ภาพถัดไป', close: 'ปิด', description: 'บรรหยัดฟาร์มเลี้ยงไก่พม่า 3 สายเลือด รวมถึงไก่พม่าหัวจุกแม่สะเรียง อาหารที่ให้มีทั้งข้าวโพด ข้าวเปลือก อาหารสัตว์ และหญ้า',
    photo: 'พื้นที่สำหรับรูปไก่', chicken: 'ไก่หมายเลข', breed: 'สายพันธุ์',
    weight: 'น้ำหนัก', availability: 'สถานะ', price: 'ราคา',
    messenger: 'Facebook Messenger', line: 'LINE · ค้นหาด้วยเบอร์โทร', phone: 'โทรศัพท์ระหว่างประเทศ', email: 'อีเมล'
  },
  en: {
    skip: 'Skip to content', logo: 'Logo', name: 'Baniad Farm', home: 'Home',
    about: 'About the farm', catalogue: 'Our chickens', contact: 'Contact us',
    enquire: 'Ask about price and availability',
    welcome: 'Welcome to', intro: 'Mae Sariang Burmese crested chickens for retail sale', browse: 'View our chickens',
    cover: 'Long-tailed white chicken by a fence', prev: 'Previous photo', next: 'Next photo', close: 'Close', description: 'We raise chickens from three Burmese bloodlines, including the Mae Sariang crested line. We feed our birds corn, unhusked rice, poultry feed and grass.',
    photo: 'Chicken photo placeholder', chicken: 'Chicken', breed: 'Breed',
    weight: 'Weight', availability: 'Availability', price: 'Price',
    messenger: 'Facebook Messenger', line: 'LINE · Search by phone', phone: 'International phone', email: 'Email'
  }
};
