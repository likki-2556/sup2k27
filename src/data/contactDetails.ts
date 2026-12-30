/** Contact details supplied by the festival organiser for the public contact page. */
export const STUDENT_CONTACTS = [
  { name: 'Charan Teja K.', phone: '6309095469' },
  { name: 'Dinesh P', phone: '8143016000' },
  { name: 'Ipsitha P', phone: '9676583697' },
  { name: 'Karthikeya K', phone: '7671960701' },
  { name: 'Karthikeyan A', phone: '8331921553' },
  { name: 'Likhithsai V', phone: '9246193355' },
  { name: 'Nikhil T', phone: '8977114648' },
  { name: 'Teja I', phone: '9246309791' },
  { name: 'Vamsi Krishna Ch.', phone: '8125605664' },
  { name: 'Venugopal V', phone: '8309899606' },
];

export const COORDINATOR_PHONES: Record<string, string> = {
  'Dr. S. Suhasini': '9866091802',
  'Dr. G. Kalyani': '8465930550',
  'Dr. S. Jaya Prakash': '9848143200',
};

export const FINANCIAL_COORDINATOR = {
  name: 'Dr. K. Sita Kumari',
  role: 'Associate Professor, Dept. of AI',
};

const QUERY_NAMES = ['Teja I', 'Karthikeyan A', 'Nikhil T', 'Dinesh P'];
export const QUERY_CONTACTS = QUERY_NAMES.flatMap(name => STUDENT_CONTACTS.filter(c => c.name === name));
export const SUPPORT_STUDENT_CONTACTS = STUDENT_CONTACTS.filter(c => !QUERY_NAMES.includes(c.name));
