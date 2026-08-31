import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'income-certificate',
    name: 'Income Certificate',
    nameMr: 'उत्पन्नाचा दाखला',
    category: 'certificates',
    department: 'Revenue Department',
    departmentMr: 'महसूल विभाग',
    tagline: 'Official annual family income proof for education, subsidies and schemes',
    taglineMr: 'शिक्षण, सवलती आणि योजनांसाठी अधिकृत वार्षिक कौटुंबिक उत्पन्न पुरावा',
    description: 'An official certificate issued by the Sub-Divisional Officer / Tehsildar certifying the annual income of an individual or family from all sources for the preceding 1 to 3 financial years.',
    descriptionMr: 'मागील १ ते ३ आर्थिक वर्षांतील सर्व स्रोतांकडून मिळणारे वार्षिक उत्पन्न प्रमाणित करणारे अधिकृत प्रमाणपत्र, जे उपविभागीय अधिकारी किंवा तहसीलदार यांच्यामार्फत जारी केले जाते.',
    simplifiedExplanation: 'A document that proves how much money your family earns in a year. Needed when applying for college fee concessions, scholarships, government health schemes (like Mahatma Phule Jan Arogya Yojana), and ration card upgrades.',
    simplifiedExplanationMr: 'तुमच्या कुटुंबाचे वर्षाला किती उत्पन्न आहे हे सिद्ध करणारा सरकारी दाखला. कॉलेज फी सवलत, शिष्यवृत्ती, महात्मा फुले जन आरोग्य योजना व रेशन कार्डसाठी हा दाखला लागतो.',
    processingDays: 3,
    fee: 33.60,
    convenienceFee: 10.00,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['student', 'farmer', 'general'],
    validity: '1 Year / 3 Years from issue date',
    validityMr: 'जारी केल्याच्या तारखेपासून १ वर्ष / ३ वर्षे',
    eligibility: [
      'Must be a permanent resident of Maharashtra State',
      'Applicant or parent/guardian must have legitimate income proof',
      'Must have valid Aadhaar card and local address proof'
    ],
    eligibilityMr: [
      'अर्जदार महाराष्ट्र राज्याचा कायमस्वरूपी रहिवासी असणे आवश्यक आहे',
      'अर्जदार अथवा पालकांकडे उत्पन्नाचा अधिकृत पुरावा असणे आवश्यक',
      'वैध आधार कार्ड आणि स्थानिक पत्ता पुरावा आवश्यक'
    ],
    requiredDocuments: [
      { id: 'doc-aadhaar', name: 'Aadhaar Card (Identity Proof)', nameMr: 'आधार कार्ड (ओळख पुरावा)', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-address', name: 'Ration Card / Electricity Bill (Address Proof)', nameMr: 'रेशन कार्ड / वीज बिल (पत्ता पुरावा)', mandatory: true, walletKey: 'address_proof' },
      { id: 'doc-income', name: 'Salary Slip / Talathi Income Report / IT Return', nameMr: 'पगार पावती / तलाठी अहवाल / आयटीआर', mandatory: true, walletKey: 'income_proof' },
      { id: 'doc-photo', name: 'Applicant Passport Size Photograph', nameMr: 'अर्जदाराचे पासपोर्ट आकाराचे छायाचित्र', mandatory: true, walletKey: 'photo' },
      { id: 'doc-affidavit', name: 'Self Declaration / Affidavit (Form 16A)', nameMr: 'स्वयंघोषणापत्र / प्रतिज्ञापत्र', mandatory: false }
    ],
    steps: [
      { step: 1, title: 'Fill Details Online', titleMr: 'माहिती भरा', desc: 'Enter basic personal info, occupation, and family annual income breakdown.', descMr: 'वैयक्तिक माहिती आणि कौटुंबिक उत्पन्नाचा तपशील भरा.' },
      { step: 2, title: 'Attach Documents', titleMr: 'कागदपत्रे जोडा', desc: 'Attach directly from your DigiLocker / Document Wallet in 1-click.', descMr: 'डिजीलॉकर किंवा डॉक्युमेंट वॉलेटमधून एका क्लिकमध्ये जोडा.' },
      { step: 3, title: 'Pay Nominal Fee', titleMr: 'शुल्क भरा', desc: 'Pay ₹33.60 via UPI (Google Pay, PhonePe, Paytm) or Card.', descMr: 'यूपीआय किंवा कार्डद्वारे ₹३३.६० सरकारी शुल्क भरा.' },
      { step: 4, title: 'Tehsildar Verification', titleMr: 'तहसीलदार पडताळणी', desc: 'Circle officer & Tehsildar digitally verify the documents within 3 days.', descMr: 'मंडळ अधिकारी व तहसीलदार ३ दिवसांत डिजिटल पडताळणी करतात.' },
      { step: 5, title: 'Download Certificate', titleMr: 'दाखला डाउनलोड करा', desc: 'Get QR-coded, digitally signed certificate directly in your Vault and SMS/WhatsApp.', descMr: 'क्यूआर कोडसह डिजिटल स्वाक्षरी असलेला दाखला थेट व्हॉट्सअॅप व डॅशबोर्डवर मिळवा.' }
    ],
    faqs: [
      {
        question: 'How long is the Income Certificate valid?',
        questionMr: 'उत्पन्नाच्या दाखल्याची वैधता किती दिवस असते?',
        answer: 'Income certificates are typically issued for 1 financial year or 3 financial years depending on your requirement (e.g. scholarship vs land deed).',
        answerMr: 'उत्पन्नाचा दाखला गरजेनुसार १ आर्थिक वर्ष किंवा ३ आर्थिक वर्षांसाठी वैध असतो.'
      },
      {
        question: 'Do I need to visit the Tehsil office in person?',
        questionMr: 'मला तहसील कार्यालयात प्रत्यक्ष जावे लागेल का?',
        answer: 'No! Under Aaple Sarkar 2.0, the entire process is 100% faceless and online. The certificate comes with an official digital signature and verifiable QR code.',
        answerMr: 'नाही! आपले सरकार २.० अंतर्गत संपूर्ण प्रक्रिया १००% ऑनलाइन आहे. डिजिटल स्वाक्षरी असलेला दाखला थेट ऑनलाइन मिळतो.'
      }
    ]
  },
  {
    id: 'caste-certificate',
    name: 'Caste Certificate',
    nameMr: 'जात प्रमाणपत्र',
    category: 'certificates',
    department: 'Social Justice & Special Assistance',
    departmentMr: 'सामाजिक न्याय व विशेष सहाय्य विभाग',
    tagline: 'Official proof of caste category (SC/ST/VJNT/OBC/SBC/SEBC)',
    taglineMr: 'जात प्रवर्गाचा अधिकृत पुरावा (अनुसूचित जाती/जमाती/इमाव/विमुक्त जाती)',
    description: 'Document issued to prove that a citizen belongs to a notified scheduled caste, scheduled tribe, or other backward class recognized in Maharashtra.',
    descriptionMr: 'नागरिक महाराष्ट्रात अधिसूचित अनुसूचित जाती, जमाती किंवा इतर मागास प्रवर्गातील असल्याचा कायदेशीर दाखला.',
    simplifiedExplanation: 'A permanent certificate that confirms your caste community. Needed for admissions under reservation, scholarships, government jobs, and government welfare schemes.',
    simplifiedExplanationMr: 'तुमची जात प्रमाणित करणारा दाखला. शालेय-महाविद्यालयीन प्रवेश, शिष्यवृत्ती, सरकारी नोकऱ्या आणि विविध सवलतींसाठी आवश्यक असतो.',
    processingDays: 7,
    fee: 45.00,
    convenienceFee: 10.00,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['student', 'general'],
    validity: 'Lifetime (Permanent)',
    validityMr: 'कायमस्वरूपी (आजीवन)',
    eligibility: [
      'Citizen belongs to a notified caste/tribe in Maharashtra',
      'Proof of ancestral residence in Maharashtra prior to designated cutoff year (1950/1961/1967)',
      'Valid School Leaving Certificate mentioning caste'
    ],
    eligibilityMr: [
      'नागरिक महाराष्ट्रातील अधिसूचित जाती/जमातीमधील असणे आवश्यक',
      'ठरवून दिलेल्या वर्षापूर्वीपासून (१९५०/१९६१/१९६७) महाराष्ट्रातील वास्तव्याचा पुरावा',
      'शाळा सोडल्याचा दाखला (जात नमूद असलेला)'
    ],
    requiredDocuments: [
      { id: 'doc-aadhaar', name: 'Aadhaar Card', nameMr: 'आधार कार्ड', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-lc-applicant', name: 'Applicant School Leaving Certificate (LC)', nameMr: 'अर्जदाराचा शाळा सोडल्याचा दाखला (टी.सी.)', mandatory: true, walletKey: 'school_lc' },
      { id: 'doc-lc-father', name: 'Father / Blood Relative School Leaving Certificate or Caste Certificate', nameMr: 'वडिलांचा / रक्ताच्या नातेवाईकांचा शाळा सोडल्याचा दाखला किंवा जात दाखला', mandatory: true, walletKey: 'relative_proof' },
      { id: 'doc-residence-proof', name: 'Proof of Residence in Maharashtra before Cutoff', nameMr: 'स्थलांतरापूर्वीच्या वास्तव्याचा पुरावा', mandatory: true },
      { id: 'doc-photo', name: 'Applicant Passport Size Photograph', nameMr: 'अर्जदाराचे पासपोर्ट छायाचित्र', mandatory: true, walletKey: 'photo' }
    ],
    steps: [
      { step: 1, title: 'Fill Caste & Genealogy', titleMr: 'जात व वंशावळ माहिती भरा', desc: 'Select caste category, sub-caste, and blood relative references.', descMr: 'प्रवर्ग, उपजात आणि रक्ताच्या नातेवाईकांची माहिती भरा.' },
      { step: 2, title: 'Upload Historical Proofs', titleMr: 'ऐतिहासिक पुरावे जोडा', desc: 'Upload Leaving Certificates and genealogical tree declaration.', descMr: 'शाळा सोडल्याचा दाखला व वंशावळ प्रतिज्ञापत्र जोडा.' },
      { step: 3, title: 'Pay Application Fee', titleMr: 'शुल्क भरा', desc: 'Pay ₹55 online with receipt generation.', descMr: '₹५५ शुल्क ऑनलाइन भरा.' },
      { step: 4, title: 'Scrutiny by SDO', titleMr: 'उपविभागीय अधिकारी तपासणी', desc: 'Sub-Divisional Officer / Dy. Collector reviews lineage records.', descMr: 'उपविभागीय अधिकारी नोंदींची पडताळणी करतात.' },
      { step: 5, title: 'Download Certificate', titleMr: 'प्रमाणपत्र प्राप्त करा', desc: 'Get lifetime valid barcode and QR stamped caste certificate.', descMr: 'कायमस्वरूपी वैध बारकोड व क्यूआर कोड असलेले प्रमाणपत्र मिळवा.' }
    ],
    faqs: [
      {
        question: 'Is Caste Certificate different from Caste Validity?',
        questionMr: 'जात प्रमाणपत्र आणि जात पडताळणी प्रमाणपत्र (Caste Validity) वेगळे आहे का?',
        answer: 'Yes. First, you get the Caste Certificate from the Revenue SDO office. Later, for professional college admissions (like MBBS/Engineering) or election contests, you submit it to the Scrutiny Committee for a Caste Validity Certificate.',
        answerMr: 'होय. प्रथम महसूल विभागाकडून जात दाखला मिळतो. त्यानंतर इंजिनिअरिंग, मेडिकल किंवा निवडणुकीसाठी जात पडताळणी समितीकडून वैधता (Validity) घ्यावी लागते.'
      }
    ]
  },
  {
    id: 'domicile-certificate',
    name: 'Age, Nationality & Domicile Certificate',
    nameMr: 'वय, राष्ट्रीयत्व आणि अधिवास प्रमाणपत्र',
    category: 'certificates',
    department: 'Revenue Department',
    departmentMr: 'महसूल विभाग',
    tagline: 'Proof of 15+ years continuous residence in Maharashtra State',
    taglineMr: 'महाराष्ट्र राज्यात १५+ वर्षे सलग वास्तव्याचा कायदेशीर पुरावा',
    description: 'Statutory certificate confirming an individual has been residing continuously in Maharashtra for at least 15 years, qualifying for state-quota educational admissions and government recruitment.',
    descriptionMr: 'अर्जदार महाराष्ट्रात किमान १५ वर्षांपासून वास्तव्यास असल्याचे प्रमाणित करणारे प्रमाणपत्र, जे राज्य कोट्यातील प्रवेश आणि भरतीसाठी आवश्यक असते.',
    simplifiedExplanation: 'Proves you are a resident of Maharashtra for at least 15 years. Essential for state college quota (MHT-CET, NEET, CAP rounds) and Maharashtra government jobs (MPSC).',
    simplifiedExplanationMr: 'तुम्ही महाराष्ट्रात किमान १५ वर्षांपासून राहता हे सिद्ध करणारा दाखला. इंजिनिअरिंग, मेडिकल, सीईटी प्रवेश आणि महाराष्ट्र शासनाच्या नोकऱ्यांसाठी अत्यंत आवश्यक.',
    processingDays: 5,
    fee: 33.60,
    convenienceFee: 10.00,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['student', 'general'],
    validity: 'Lifetime (Permanent)',
    validityMr: 'कायमस्वरूपी (आजीवन)',
    eligibility: [
      'Continuous residence in Maharashtra for minimum 15 years',
      'Birth in Maharashtra or school education completed in Maharashtra',
      'Valid identity and ancestral/parental address proof'
    ],
    eligibilityMr: [
      'महाराष्ट्रात सलग १५ वर्षे वास्तव्य असणे आवश्यक',
      'महाराष्ट्रात जन्म किंवा शालेय शिक्षण पूर्ण झालेले असावे',
      'वैध ओळख व पालकांचा १५ वर्षांचा वास्तव्याचा पुरावा'
    ],
    requiredDocuments: [
      { id: 'doc-aadhaar', name: 'Aadhaar Card', nameMr: 'आधार कार्ड', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-birth', name: 'Birth Certificate / School Leaving Certificate', nameMr: 'जन्म दाखला / शाळा सोडल्याचा दाखला', mandatory: true, walletKey: 'school_lc' },
      { id: 'doc-residence-15yr', name: '15 Years Residence Proof (Ration card / Electricity bills / Property tax)', nameMr: '१५ वर्षांच्या वास्तव्याचा पुरावा (रेशन कार्ड / वीज बिल / कर पावती)', mandatory: true, walletKey: 'address_proof' },
      { id: 'doc-photo', name: 'Passport Size Photograph', nameMr: 'पासपोर्ट छायाचित्र', mandatory: true, walletKey: 'photo' }
    ],
    steps: [
      { step: 1, title: 'Fill Residence History', titleMr: 'वास्तव्याचा तपशील भरा', desc: 'Enter 15-year stay address and schooling details.', descMr: '१५ वर्षांचा वास्तव्याचा पत्ता व शाळेचा तपशील भरा.' },
      { step: 2, title: 'Upload Proofs', titleMr: 'पुरावे अपलोड करा', desc: 'Attach Birth proof and continuous stay documents.', descMr: 'जन्माचा पुरावा व जुने वास्तव्याचे पुरावे जोडा.' },
      { step: 3, title: 'Pay Online', titleMr: 'ऑनलाइन शुल्क भरा', desc: 'Pay ₹33.60 fee.', descMr: '₹३३.६० शुल्क भरा.' },
      { step: 4, title: 'Tehsil Verification', titleMr: 'तहसील पडताळणी', desc: 'Online digital verification within 5 working days.', descMr: '५ कामकाजाच्या दिवसांत डिजिटल पडताळणी.' },
      { step: 5, title: 'Certificate Issued', titleMr: 'दाखला प्राप्त', desc: 'Lifetime digitally signed Domicile certificate generated.', descMr: 'कायमस्वरूपी वैध अधिवास प्रमाणपत्र प्राप्त होते.' }
    ],
    faqs: [
      {
        question: 'Can I use this for CAP admissions in Engineering and Medical?',
        questionMr: 'सीईटी आणि मेडिकल कॅप राउंडसाठी हा दाखला चालतो का?',
        answer: 'Yes! This official digitally signed Domicile certificate is directly recognized by CET Cell, Directorate of Technical Education (DTE), and State Common Entrance Test Cell.',
        answerMr: 'होय! हा डिजिटल स्वाक्षरी असलेला दाखला सीईटी सेल आणि सर्व शैक्षणिक प्रवेशांसाठी १००% ग्राह्य धरला जातो.'
      }
    ]
  },
  {
    id: 'non-creamy-layer',
    name: 'Non-Creamy Layer Certificate (NCL)',
    nameMr: 'नॉन क्रिमीलेअर प्रमाणपत्र',
    category: 'certificates',
    department: 'Social Justice & Special Assistance',
    departmentMr: 'सामाजिक न्याय व विशेष सहाय्य विभाग',
    tagline: 'Required for OBC, VJNT, SBC category reservation benefits',
    taglineMr: 'इमाव, विजाभज, विमाप्र प्रवर्गातील आरक्षणाचा लाभ मिळवण्यासाठी आवश्यक',
    description: 'Certifies that an applicant belonging to OBC/VJNT/SBC category does not fall under the creamy layer (annual family income is within government prescribed limit of ₹8 Lakhs).',
    descriptionMr: 'इमाव/विजाभज/विमाप्र प्रवर्गातील अर्जदाराचे कौटुंबिक वार्षिक उत्पन्न विहित मर्यादेत (₹८ लाखांच्या आत) असल्याचे प्रमाणित करणारे प्रमाणपत्र.',
    simplifiedExplanation: 'Proves that your family income is below ₹8 Lakhs per year so you can avail OBC/NT/SBC reservation seats in education and competitive exams.',
    simplifiedExplanationMr: 'तुमच्या कुटुंबाचे वार्षिक उत्पन्न ८ लाखांच्या आत आहे हे सिद्ध करणारा दाखला. ओबीसी/व्हीजेएनटी कोट्यातून प्रवेश व परीक्षा सवलतीसाठी हा दाखला लागतो.',
    processingDays: 5,
    fee: 45.00,
    convenienceFee: 10.00,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['student', 'general'],
    validity: '3 Financial Years',
    validityMr: '३ आर्थिक वर्षे',
    eligibility: [
      'Citizen belongs to recognized OBC / VJ / NT / SBC / SEBC category in Maharashtra',
      'Gross family annual income for the last 3 financial years must be less than ₹8,00,000'
    ],
    eligibilityMr: [
      'महाराष्ट्र राज्यातील इतर मागास / विमुक्त जाती / भटक्या जमाती प्रवर्गातील असणे आवश्यक',
      'मागील ३ वर्षांतील कुटुंबाचे सरासरी वार्षिक उत्पन्न ₹८ लाखांपेक्षा कमी असणे आवश्यक'
    ],
    requiredDocuments: [
      { id: 'doc-caste', name: 'Applicant / Father Caste Certificate', nameMr: 'अर्जदार / वडिलांचा जात दाखला', mandatory: true, walletKey: 'caste_cert' },
      { id: 'doc-income-3yr', name: '3-Year Income Proof / ITR / Form 16', nameMr: 'मागील ३ वर्षांचा उत्पन्न पुरावा / आयटीआर', mandatory: true, walletKey: 'income_proof' },
      { id: 'doc-aadhaar', name: 'Aadhaar Card', nameMr: 'आधार कार्ड', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-photo', name: 'Passport Photograph', nameMr: 'पासपोर्ट छायाचित्र', mandatory: true, walletKey: 'photo' }
    ],
    steps: [
      { step: 1, title: 'Fill 3-Year Income Details', titleMr: '३ वर्षांचा उत्पन्न तपशील भरा', desc: 'Enter income from salary, agriculture, and business for past 3 years.', descMr: 'मागील ३ वर्षांच्या शेती, पगार व व्यवसायाचे उत्पन्न भरा.' },
      { step: 2, title: 'Upload Caste & Income Proof', titleMr: 'कागदपत्रे जोडा', desc: 'Upload Caste Certificate and 3-year Income slips.', descMr: 'जात दाखला व ३ वर्षांचे उत्पन्न पुरावे जोडा.' },
      { step: 3, title: 'Pay Fee', titleMr: 'शुल्क भरा', desc: 'Pay ₹55 application fee.', descMr: '₹५५ सरकारी शुल्क भरा.' },
      { step: 4, title: 'Digital Approval', titleMr: 'डिजिटल मंजुरी', desc: 'SDO / Tehsildar reviews and issues 3-year valid NCL.', descMr: 'तहसीलदार पडताळणी करून ३ वर्षांसाठी वैध दाखला देतात.' }
    ],
    faqs: [
      {
        question: 'What is the validity of the Non-Creamy Layer Certificate?',
        questionMr: 'नॉन क्रिमीलेअर प्रमाणपत्राची मुदत किती असते?',
        answer: 'In Maharashtra, NCL certificates are issued with 3 years validity (till 31st March of the 3rd financial year).',
        answerMr: 'महाराष्ट्रात नॉन क्रिमीलेअर दाखला ३ आर्थिक वर्षांसाठी (३१ मार्चपर्यंत) वैध असतो.'
      }
    ]
  },
  {
    id: '7-12-extract',
    name: 'Digitally Signed 7/12 & 8A Extract (Mahabhulekh)',
    nameMr: 'डिजिटल स्वाक्षरीत ७/१२ व ८-अ उतारा (महाभूमी)',
    category: 'farmer',
    department: 'Revenue & Land Records (Mahabhumi)',
    departmentMr: 'महसूल व भूमी अभिलेख विभाग',
    tagline: 'Instant official digital land ownership and crop rights record',
    taglineMr: 'जमीन मालकी हक्क आणि पीक पाहणीची तत्काळ अधिकृत डिजिटल प्रत',
    description: 'Instant official digitally signed 7/12 (Satbara), 8A holding extract, and property card with QR verification, valid in all banks and courts.',
    descriptionMr: 'भूमी अभिलेख विभागाचा डिजिटल स्वाक्षरी असलेला ७/१२, ८-अ व मिळकत पत्रिका. बँक कर्ज आणि न्यायालयीन कामांसाठी त्वरित उपलब्ध.',
    simplifiedExplanation: 'Your official land ownership document showing survey number, owner names, land area, bank loans/boja, and seasonal crop records.',
    simplifiedExplanationMr: 'तुमच्या शेतजमिनीचा मालकी हक्क, गट क्रमांक, क्षेत्रफळ, बँक बोजा आणि पीक पाहणी दर्शवणारा अधिकृत सरकारी उतारा.',
    processingDays: 0,
    fee: 15.00,
    convenienceFee: 0,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['farmer', 'general', 'business'],
    validity: 'Current Record (Instant)',
    validityMr: 'चालू अभिलेख (त्वरित)',
    eligibility: [
      'Anyone can view and download public land records by providing District, Taluka, Village, and Survey/Gat Number'
    ],
    eligibilityMr: [
      'जिल्हा, तालुका, गाव आणि गट क्रमांक टाकून कोणताही नागरिक ७/१२ डाऊनलोड करू शकतो'
    ],
    requiredDocuments: [
      { id: 'doc-gat', name: 'Survey / Gat Number details', nameMr: 'गट क्रमांक / सर्व्हे नंबर तपशील', mandatory: true }
    ],
    steps: [
      { step: 1, title: 'Select Location', titleMr: 'गाव व तालुका निवडा', desc: 'Choose District, Taluka, Village, and Gat number.', descMr: 'जिल्हा, तालुका, गाव आणि सर्व्हे नंबर निवडा.' },
      { step: 2, title: 'Pay ₹15', titleMr: '₹१५ नाममात्र शुल्क भरा', desc: 'Pay ₹15 via UPI for instant digitally signed document.', descMr: 'यूपीआयद्वारे त्वरित ₹१५ भरा.' },
      { step: 3, title: 'Instant Download', titleMr: 'त्वरित डाऊनलोड करा', desc: 'Download digitally signed 7/12 with QR code usable for bank loans.', descMr: 'बँक कर्ज व सर्व कामांसाठी वैध असलेला क्यूआर कोड युक्त ७/१२ डाऊनलोड करा.' }
    ],
    faqs: [
      {
        question: 'Does this digitally signed 7/12 require Talathi signature?',
        questionMr: 'या डिजिटल ७/१२ वर तलाठ्याच्या सही-शिक्क्याची गरज आहे का?',
        answer: 'No! As per Maharashtra Government GR, digitally signed 7/12 with QR code is 100% legally valid without any manual stamp or signature.',
        answerMr: 'नाही! महाराष्ट्र शासनाच्या आदेशानुसार डिजिटल स्वाक्षरीत ७/१२ वर कोणत्याही सही-शिक्क्याची गरज नसून तो सर्व बँका व न्यायालयांत कायदेशीर ग्राह्य आहे.'
      }
    ]
  },
  {
    id: 'mahadbt-scholarship',
    name: 'MahaDBT Post-Matric Scholarship Scheme',
    nameMr: 'महाडीबीटी मॅट्रिकोत्तर शिष्यवृत्ती योजना',
    category: 'student',
    department: 'Higher & Technical Education / Social Justice',
    departmentMr: 'उच्च व तंत्रशिक्षण / सामाजिक न्याय विभाग',
    tagline: 'Tuition fee reimbursement and maintenance allowance for college students',
    taglineMr: 'महाविद्यालयीन विद्यार्थ्यांसाठी शिक्षण शुल्क परतावा व निर्वाह भत्ता',
    description: 'Flagship DBT scheme reimbursing 50% to 100% college tuition fees and exam fees directly into bank accounts for eligible SC/ST/OBC/EBC/SEBC students.',
    descriptionMr: 'पात्र एससी/एसटी/ओबीसी/ईबीसी विद्यार्थ्यांसाठी ५०% ते १००% कॉलेज फी परतावा थेट बँक खात्यात जमा करणारी योजना.',
    simplifiedExplanation: 'Get your engineering, medical, arts, commerce, or science college tuition fees waived or deposited into your bank account under Maharashtra government scholarships.',
    simplifiedExplanationMr: 'कॉलेज फी माफ किंवा थेट बँक खात्यात मिळवण्यासाठी महाडीबीटी शिष्यवृत्तीचा अर्ज.',
    processingDays: 14,
    fee: 0,
    convenienceFee: 0,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['student'],
    validity: '1 Academic Year',
    validityMr: '१ शैक्षणिक वर्ष',
    eligibility: [
      'Enrolled in recognized Maharashtra university/college post-SSC/HSC',
      'Valid Caste, Income, and Domicile Certificate linked with Aadhaar NPCI bank account',
      'Annual family income within category limits (e.g. ₹2.5L for SC/ST, ₹8L for OBC/EBC)'
    ],
    eligibilityMr: [
      'मान्यताप्राप्त कॉलेजमध्ये प्रवेश घेतलेला विद्यार्थी',
      'आधार बँक खात्याशी जोडलेले (NPCI Mapping) असावे',
      'प्रवर्गानुसार विहित उत्पन्न मर्यादेत असणे आवश्यक'
    ],
    requiredDocuments: [
      { id: 'doc-aadhaar', name: 'Aadhaar Card', nameMr: 'आधार कार्ड', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-income', name: 'Income Certificate (Current Year)', nameMr: 'उत्पन्नाचा दाखला (चालू वर्ष)', mandatory: true, walletKey: 'income_proof' },
      { id: 'doc-caste', name: 'Caste Certificate (if applicable)', nameMr: 'जात प्रमाणपत्र', mandatory: false, walletKey: 'caste_cert' },
      { id: 'doc-domicile', name: 'Domicile Certificate', nameMr: 'अधिवास दाखला', mandatory: true, walletKey: 'domicile_cert' },
      { id: 'doc-fee-receipt', name: 'College Admission Fee Receipt & Allotment Letter', nameMr: 'कॉलेज प्रवेश पावती व वाटप पत्र', mandatory: true },
      { id: 'doc-marksheet', name: 'Previous Year Marksheet', nameMr: 'मागील वर्षाचे गुणपत्रक', mandatory: true }
    ],
    steps: [
      { step: 1, title: 'Aadhaar Authentication', titleMr: 'आधार प्रमाणीकरण', desc: 'Verify Aadhaar OTP to check NPCI bank account linking.', descMr: 'आधार ओटीपीद्वारे बँक खाते पडताळा.' },
      { step: 2, title: 'Select College & Course', titleMr: 'कॉलेज व अभ्यासक्रम निवडा', desc: 'Choose your enrolled college and CAP admission details.', descMr: 'तुमचे कॉलेज व अभ्यासक्रम निवडा.' },
      { step: 3, title: 'Attach Reusable Documents', titleMr: 'कागदपत्रे जोडा', desc: 'Pull Income, Caste, and Domicile from your Document Wallet.', descMr: 'वॉलेटमधून उत्पन्न, जात व अधिवास दाखले एका क्लिकमध्ये जोडा.' },
      { step: 4, title: 'College & Dept Scrutiny', titleMr: 'कॉलेज व विभाग पडताळणी', desc: 'Principal verifies admission; department sanctions fee directly to college/student.', descMr: 'कॉलेज पडताळणीनंतर शिष्यवृत्ती मंजूर होते.' }
    ],
    faqs: [
      {
        question: 'When will scholarship money be credited?',
        questionMr: 'शिष्यवृत्तीचे पैसे खात्यात कधी जमा होतात?',
        answer: 'Installment 1 is usually disbursed within 30-45 days of college desk scrutiny directly via Aadhaar-linked DBT into your bank account.',
        answerMr: 'कॉलेजने पडताळणी केल्यावर ३० ते ४५ दिवसांत पहिला हप्ता थेट आधार लिंक खात्यात जमा होतो.'
      }
    ]
  },
  {
    id: 'pm-fasal-bima',
    name: 'Crop Insurance Scheme (1 Rupee Fasal Bima)',
    nameMr: '१ रुपयात पीक विमा योजना (पंतप्रधान पीक विमा)',
    category: 'farmer',
    department: 'Agriculture Department',
    departmentMr: 'कृषी विभाग',
    tagline: 'Comprehensive crop loss cover for farmers at only ₹1 premium',
    taglineMr: 'शेतकऱ्यांसाठी अवघ्या ₹१ मध्ये सर्वंकष पीक नुकसान भरपाई विमा संरक्षण',
    description: 'Historic Maharashtra Government initiative providing comprehensive financial security to farmers against natural calamities, unseasonal rains, drought, and pests at just ₹1 token premium.',
    descriptionMr: 'अस्मानी संकटे, अवकाळी पाऊस, दुष्काळ आणि कीड-रोगांपासून पिकांना संरक्षण देणारी अवघ्या ₹१ मधील ऐतिहासिक योजना.',
    simplifiedExplanation: 'Protect your soybean, cotton, onion, sugarcane, and other crops from drought and unseasonal rainfall damages. Farmers only pay ₹1; the remaining subsidy is paid by Maharashtra government.',
    simplifiedExplanationMr: 'अवकाळी पाऊस किंवा दुष्काळामुळे पिकांचे नुकसान झाल्यास भरपाई मिळवण्यासाठी शेतकरी फक्त १ रुपया भरून पीक विमा उतरवू शकतात.',
    processingDays: 1,
    fee: 1.00,
    convenienceFee: 0,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['farmer'],
    validity: 'Current Crop Season (Kharif / Rabi)',
    validityMr: 'चालू पीक हंगाम (खरीप / रब्बी)',
    eligibility: [
      'Farmer cultivating notified crops in Maharashtra',
      'Landholding recorded in 7/12 extract or valid tenant agreement',
      'Active bank account linked with Aadhaar'
    ],
    eligibilityMr: [
      'महाराष्ट्रातील अधिसूचित पिकांची लागवड करणारा शेतकरी',
      '७/१२ वर नाव असणे किंवा भाडेपट्टा करार असणे आवश्यक',
      'आधार संलग्न बँक खाते असणे आवश्यक'
    ],
    requiredDocuments: [
      { id: 'doc-7-12', name: '7/12 Extract with Crop Entry (E-Pik Pahani)', nameMr: 'ई-पीक पाहणी नोंद असलेला ७/१२ उतारा', mandatory: true, walletKey: 'land_712' },
      { id: 'doc-aadhaar', name: 'Aadhaar Card', nameMr: 'आधार कार्ड', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-passbook', name: 'Bank Passbook / Cancelled Cheque', nameMr: 'बँक पासबुक प्रत', mandatory: true, walletKey: 'bank_passbook' },
      { id: 'doc-sowing', name: 'Sowing Certificate / Self Declaration', nameMr: 'पीक पेरणी स्वयंघोषणापत्र', mandatory: true }
    ],
    steps: [
      { step: 1, title: 'Enter Land Survey & Crop', titleMr: 'गट क्रमांक व पीक निवडा', desc: 'Select crop name (Soybean, Cotton, Tur, etc.) and acreage from 7/12.', descMr: 'गट क्रमांक, पीक (सोयाबीन, कापूस इ.) आणि क्षेत्रफळ निवडा.' },
      { step: 2, title: 'Pay ₹1 Token', titleMr: '₹१ विमा शुल्क भरा', desc: 'Pay ₹1 via UPI to generate official insurance policy receipt.', descMr: 'यूपीआयद्वारे ₹१ भरून विमा पावती मिळवा.' },
      { step: 3, title: 'Instant Policy Certificate', titleMr: 'विमा पावती डाऊनलोड करा', desc: 'Get insurance coverage acknowledgement with claim helpline details.', descMr: 'दावा हेल्पलाइन क्रमांकासह अधिकृत विमा प्रमाणपत्र डाऊनलोड करा.' }
    ],
    faqs: [
      {
        question: 'How to claim insurance if crops get damaged by rain?',
        questionMr: 'पावसामुळे पिकाचे नुकसान झाल्यास क्लेम कसा करावा?',
        answer: 'Report the crop loss within 72 hours via the Crop Insurance app, toll-free number 1800-120-8040, or directly through Aaple Sarkar portal.',
        answerMr: 'नुकसान झाल्यापासून ७२ तासांच्या आत पोर्टलवरून किंवा १८००-१२०-८०४० वर तक्रार नोंदवा.'
      }
    ]
  },
  {
    id: 'gumasta-license',
    name: 'Shop & Establishment Registration (Gumasta License)',
    nameMr: 'दुकान व आस्थापना नोंदणी (गुमास्ता परवाना)',
    category: 'business',
    department: 'Labour Department',
    departmentMr: 'कामगार विभाग',
    tagline: 'Instant legal registration for shops, offices, trade, and small businesses',
    taglineMr: 'दुकान, कार्यालय, व्यवसाय व स्टार्टअप्ससाठी त्वरित कायदेशीर नोंदणी',
    description: 'Mandatory registration certificate under Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, required to open bank current accounts and trade legally.',
    descriptionMr: 'महाराष्ट्र दुकाने व आस्थापना कायद्यांतर्गत दुकाने आणि व्यावसायिक कार्यालयांसाठी आवश्यक असणारे कायदेशीर नोंदणी प्रमाणपत्र.',
    simplifiedExplanation: 'Get your legal business license in minutes. Needed to open a current bank account, apply for business loans, and run your shop, clinic, restaurant, or IT office in Maharashtra.',
    simplifiedExplanationMr: 'नवीन दुकान किंवा व्यवसाय सुरू करण्यासाठी व बँकेत करंट अकाऊंट उघडण्यासाठी आवश्यक असलेला गुमास्ता परवाना.',
    processingDays: 1,
    fee: 50.00,
    convenienceFee: 10.00,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['business', 'general'],
    validity: 'Lifetime (for 0-9 employees) / Renewable (10+ employees)',
    validityMr: 'कायमस्वरूपी (०-९ कामगारांसाठी)',
    eligibility: [
      'Any individual or partnership/company starting commercial activity in Maharashtra',
      'Commercial premise agreement or ownership proof'
    ],
    eligibilityMr: [
      'महाराष्ट्रात व्यावसायिक उपक्रम सुरू करणारी व्यक्ती किंवा संस्था',
      'व्यावसायिक जागेचा मालकी पुरावा किंवा भाडेकरार'
    ],
    requiredDocuments: [
      { id: 'doc-aadhaar-owner', name: 'Owner / Partner Aadhaar Card', nameMr: 'मालक / भागीदाराचे आधार कार्ड', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-pan', name: 'PAN Card', nameMr: 'पॅन कार्ड', mandatory: true, walletKey: 'pan' },
      { id: 'doc-shop-photo', name: 'Shop Front Photo with Marathi Nameboard', nameMr: 'मराठी नामफलकासह दुकानाचा फोटो', mandatory: true },
      { id: 'doc-rent-agreement', name: 'Rent Agreement / Property Tax Receipt', nameMr: 'भाडेकरार / मालमत्ता कर पावती', mandatory: true }
    ],
    steps: [
      { step: 1, title: 'Fill Business Details', titleMr: 'व्यवसायाची माहिती भरा', desc: 'Enter business name, nature of business, and employee count.', descMr: 'दुकानाचे नाव, व्यवसायाचे स्वरूप व कर्मचारी संख्या भरा.' },
      { step: 2, title: 'Upload Nameboard Photo', titleMr: 'नामफलकाचा फोटो जोडा', desc: 'Attach photo of shop showing Marathi nameboard prominently.', descMr: 'मराठी पाटी स्पष्ट दिसेल असा दुकानाचा फोटो जोडा.' },
      { step: 3, title: 'Pay ₹60 Fee', titleMr: 'शुल्क भरा', desc: 'Pay nominal fee via UPI or Card.', descMr: '₹६० नोंदणी शुल्क भरा.' },
      { step: 4, title: 'Instant Intimation Certificate', titleMr: 'त्वरित परवाना डाऊनलोड', desc: 'Download Form F / Intimation certificate with official QR code in 24 hours.', descMr: 'अधिकृत क्यूआर कोडसह गुमास्ता प्रमाणपत्र २४ तासांत डाऊनलोड करा.' }
    ],
    faqs: [
      {
        question: 'Is Marathi nameboard mandatory for shops in Maharashtra?',
        questionMr: 'दुकानावर मराठी नामफलक असणे बंधनकारक आहे का?',
        answer: 'Yes! As per Maharashtra state law, shop signboards must display the establishment name in Devanagari (Marathi) script prominently.',
        answerMr: 'होय! महाराष्ट्र शासनाच्या कायद्यानुसार दुकानावर देवनागरी (मराठी) लिपीत ठळक अक्षरांत नामफलक असणे बंधनकारक आहे.'
      }
    ]
  },
  {
    id: 'senior-citizen-card',
    name: 'Senior Citizen Identity Card',
    nameMr: 'ज्येष्ठ नागरिक ओळखपत्र',
    category: 'family',
    department: 'Social Justice & Special Assistance',
    departmentMr: 'सामाजिक न्याय व विशेष सहाय्य विभाग',
    tagline: 'Concessions on MSRTC ST buses, hospitals, and welfare programs',
    taglineMr: 'एसटी बस प्रवासात मोफत/सवलत, सरकारी रुग्णालये व योजनांसाठी ओळखपत्र',
    description: 'Official digital identity card for senior citizens aged 60 and above, entitling them to free/concessional travel on ST buses and priority health services.',
    descriptionMr: '६० वर्षे आणि त्याहून अधिक वयाच्या नागरिकांसाठी एसटी महामंडळ बस प्रवासात मोफत प्रवास व वैद्यकीय सवलतींसाठी अधिकृत ओळखपत्र.',
    simplifiedExplanation: 'Enables senior citizens (60+) in Maharashtra to travel for free in MSRTC buses (above 75) or at 50% discount (60-74), and access priority government healthcare.',
    simplifiedExplanationMr: '६० वर्षांवरील ज्येष्ठांना एसटी बसमध्ये मोफत/अर्धे तिकीट प्रवास आणि सरकारी दवाखान्यांत प्राधान्य मिळवून देणारे ओळखपत्र.',
    processingDays: 3,
    fee: 25.00,
    convenienceFee: 5.00,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['senior'],
    validity: 'Lifetime',
    validityMr: 'कायमस्वरूपी',
    eligibility: [
      'Applicant must be aged 60 years or older on date of application',
      'Permanent resident of Maharashtra State'
    ],
    eligibilityMr: [
      'अर्जदाराचे वय ६० वर्षे किंवा अधिक असणे आवश्यक',
      'महाराष्ट्र राज्याचा कायमस्वरूपी रहिवासी'
    ],
    requiredDocuments: [
      { id: 'doc-aadhaar', name: 'Aadhaar Card (Age & Identity Proof)', nameMr: 'आधार कार्ड (वय व ओळख पुरावा)', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-address', name: 'Address Proof (Ration card/Electricity Bill)', nameMr: 'पत्ता पुरावा', mandatory: true, walletKey: 'address_proof' },
      { id: 'doc-blood-group', name: 'Blood Group Report / Doctor Certificate', nameMr: 'रक्तगट अहवाल', mandatory: false },
      { id: 'doc-photo', name: 'Passport Size Photo', nameMr: 'पासपोर्ट आकाराचे छायाचित्र', mandatory: true, walletKey: 'photo' }
    ],
    steps: [
      { step: 1, title: 'Verify Age via Aadhaar', titleMr: 'आधारद्वारे वय पडताळणी', desc: 'Instant age verification using Aadhaar details.', descMr: 'आधार क्रमांकावरून वयाची पडताळणी करा.' },
      { step: 2, title: 'Enter Emergency Contact', titleMr: 'आपत्कालीन संपर्क भरा', desc: 'Add family member contact number and blood group.', descMr: 'कुटुंबातील व्यक्तीचा संपर्क क्रमांक व रक्तगट भरा.' },
      { step: 3, title: 'Pay ₹30', titleMr: 'शुल्क भरा', desc: 'Pay nominal fee.', descMr: '₹३० शुल्क भरा.' },
      { step: 4, title: 'Smart Digital Card Ready', titleMr: 'स्मार्ट कार्ड तयार', desc: 'Download wallet-sized digital smart card with emergency QR code.', descMr: 'आपत्कालीन क्यूआर कोड असलेले डिजिटल स्मार्ट कार्ड डाऊनलोड करा.' }
    ],
    faqs: [
      {
        question: 'Can I travel free on MSRTC buses with this card?',
        questionMr: 'या ओळखपत्रावर एसटी बसमध्ये मोफत प्रवास करता येतो का?',
        answer: 'Citizens aged 75 and above travel 100% free (Amrut Jyeshtha Yojana) across all ST bus types in Maharashtra. Citizens aged 65-74 get a 50% discount.',
        answerMr: '७५ वर्षांवरील नागरिकांना सर्व एसटी बसेसमध्ये १००% मोफत प्रवास (अमृत ज्येष्ठ नागरिक योजना) आणि ६५ ते ७४ वयोगटातील ज्येष्ठांना ५०% सवलत मिळते.'
      }
    ]
  },
  {
    id: 'birth-death-certificate',
    name: 'Birth & Death Registration Certificate',
    nameMr: 'जन्म व मृत्यू नोंदणी प्रमाणपत्र',
    category: 'certificates',
    department: 'Urban Development & Rural Development',
    departmentMr: 'नगर विकास व ग्रामविकास विभाग',
    tagline: 'Digitally verified birth and death records from Municipal Corporations & Gram Panchayats',
    taglineMr: 'महानगरपालिका व ग्रामपंचायतींकडील डिजिटल जन्म-मृत्यू नोंद दाखला',
    description: 'Official vital records certificate issued by local governing bodies (Municipal Corporation / Nagar Parishad / Gram Panchayat) under the Registration of Births and Deaths Act.',
    descriptionMr: 'जन्म व मृत्यू नोंदणी कायद्यानुसार महानगरपालिका, नगर परिषद किंवा ग्रामपंचायतीमार्फत जारी केलेले अधिकृत प्रमाणपत्र.',
    simplifiedExplanation: 'Get a digitally signed official copy of your or your family member’s birth or death certificate anytime with zero office visits.',
    simplifiedExplanationMr: 'महानगरपालिका किंवा ग्रामपंचायतीत फेऱ्या न मारता डिजिटल स्वाक्षरी असलेला जन्म किंवा मृत्यूचा दाखला घरबसल्या मिळवा.',
    processingDays: 2,
    fee: 20.00,
    convenienceFee: 5.00,
    deliveryMode: 'Online',
    popular: true,
    featuredFor: ['family', 'general'],
    validity: 'Lifetime',
    validityMr: 'कायमस्वरूपी',
    eligibility: [
      'Event (Birth or Death) must have occurred in Maharashtra and registered with the local authority'
    ],
    eligibilityMr: [
      'जन्म किंवा मृत्यूची घटना महाराष्ट्रात झालेली असावी व स्थानिक स्वराज्य संस्थेकडे नोंद असावी'
    ],
    requiredDocuments: [
      { id: 'doc-hospital', name: 'Hospital Discharge Summary / Form 1 Birth Report', nameMr: 'रुग्णालय डिस्चार्ज कार्ड / जन्म नोंद अहवाल', mandatory: true },
      { id: 'doc-parents-aadhaar', name: 'Parents / Informant Aadhaar Card', nameMr: 'आई-वडिलांचे आधार कार्ड', mandatory: true, walletKey: 'aadhaar' }
    ],
    steps: [
      { step: 1, title: 'Search Record by Date & Place', titleMr: 'तारीख व ठिकाणानुसार शोधा', desc: 'Select Corporation / Panchayat and event date to locate record.', descMr: 'नोंद शोधण्यासाठी पालिका, रुग्णालय व जन्माची तारीख निवडा.' },
      { step: 2, title: 'Verify Details', titleMr: 'तपशील तपासा', desc: 'Check baby name, mother, and father names.', descMr: 'बाळाचे व आई-वडिलांचे नाव तपासा.' },
      { step: 3, title: 'Pay ₹25', titleMr: 'शुल्क भरा', desc: 'Pay ₹25 for digital certificate.', descMr: '₹२५ शुल्क भरा.' },
      { step: 4, title: 'Instant QR Certificate', titleMr: 'दाखला डाऊनलोड करा', desc: 'Download with official municipal seal and QR verification.', descMr: 'महापालिकेचा डिजिटल शिक्का असलेला दाखला त्वरित डाऊनलोड करा.' }
    ],
    faqs: [
      {
        question: 'Can I add child name later if not recorded at birth?',
        questionMr: 'जन्माच्या वेळी नाव नोंदवले नसेल तर नंतर नाव वाढवता येते का?',
        answer: 'Yes! You can apply for Child Name Inclusion through Aaple Sarkar within the prescribed period by submitting school records/affidavit.',
        answerMr: 'होय! पोर्टलवरून बाळाचे नाव समाविष्ट करण्यासाठी (Name Inclusion) अर्ज करता येतो.'
      }
    ]
  },
  {
    id: 'solar-krushi-pump',
    name: 'Mageel Tyala Shettale & Solar Ag Pump (Kusum Yojana)',
    nameMr: 'मागेल त्याला सौर कृषी पंप योजना (कुसुम योजना)',
    category: 'schemes',
    department: 'Energy & Agriculture Department (MSEDCL)',
    departmentMr: 'ऊर्जा व कृषी विभाग (महावितरण)',
    tagline: '90% to 95% government subsidy for 3HP, 5HP & 7.5HP solar agricultural pumps',
    taglineMr: '३, ५ व ७.५ एचपी सौर कृषी पंपासाठी ९०% ते ९५% सरकारी अनुदान',
    description: 'Daytime reliable solar electricity for agricultural irrigation with 90-95% capital cost covered by Central and Maharashtra State Government.',
    descriptionMr: 'शेतकऱ्यांना दिवसा खात्रीशीर वीज मिळण्यासाठी ९०% ते ९५% अनुदानावर सौर कृषी पंप देणारी योजना.',
    simplifiedExplanation: 'Get a 3HP, 5HP, or 7.5HP solar pump for your farm well/borewell by paying just 5% to 10% farmer contribution. No more night-time electric load shedding!',
    simplifiedExplanationMr: 'विहीर किंवा बोअरवेलसाठी अवघ्या ५% ते १०% शेतकरी हिश्श्यात सौर पंप मिळवा आणि रात्रीच्या भारनियमनातून मुक्ती मिळवा.',
    processingDays: 21,
    fee: 0,
    convenienceFee: 0,
    deliveryMode: 'Online',
    popular: false,
    featuredFor: ['farmer'],
    validity: '5-Year Warranty & Service',
    validityMr: '५ वर्षे हमी व दुरुस्ती',
    eligibility: [
      'Maharashtra farmer with cultivable agricultural land and water source (well/borewell/canal)',
      'Farmer does not have an existing conventional agricultural electricity connection'
    ],
    eligibilityMr: [
      'शेतात शाश्वत पाणी स्त्रोत (विहीर/बोअरवेल) असणारा शेतकरी',
      'पूर्वीची पारंपरिक वीज जोडणी उपलब्ध नसलेला शेतकरी'
    ],
    requiredDocuments: [
      { id: 'doc-7-12', name: '7/12 Extract with Water Source Entry', nameMr: 'पाणी नोंद असलेला ७/१२ उतारा', mandatory: true, walletKey: 'land_712' },
      { id: 'doc-aadhaar', name: 'Aadhaar Card', nameMr: 'आधार कार्ड', mandatory: true, walletKey: 'aadhaar' },
      { id: 'doc-bank-passbook', name: 'Bank Passbook', nameMr: 'बँक पासबुक प्रत', mandatory: true, walletKey: 'bank_passbook' },
      { id: 'doc-noc', name: 'Shared Well NOC / Consent Letter (if shared well)', nameMr: 'सामायिक विहीर संमतीपत्र', mandatory: false }
    ],
    steps: [
      { step: 1, title: 'Enter Water Source & Land Size', titleMr: 'पाणी स्त्रोत व जमीन निवडा', desc: 'Select pump capacity (3HP for <2.5 acres, 5HP for 2.5-5 acres).', descMr: 'जमिनीच्या क्षेत्रफळानुसार ३ किंवा ५ एचपी पंप निवडा.' },
      { step: 2, title: 'Upload 7/12 & Aadhaar', titleMr: 'कागदपत्रे जोडा', desc: 'Attach land records.', descMr: '७/१२ व आधार कार्ड जोडा.' },
      { step: 3, title: 'Survey by MSEDCL', titleMr: 'महावितरण सर्वेक्षण', desc: 'Field engineer validates location coordinates via mobile app.', descMr: 'महावितरणचे अभियंता जागेवर येऊन पाहणी करतात.' },
      { step: 4, title: 'Pay 10% Share', titleMr: 'शेतकरी हिस्सा भरा', desc: 'Pay subsidized 10% share online.', descMr: '१०% शेतकरी हिस्सा ऑनलाइन भरा.' },
      { step: 5, title: 'Installation & Commissioning', titleMr: 'सौर पंप उभारणी', desc: 'Vendor installs solar panels, pump, and smart controller at your farm.', descMr: 'एजन्सीमार्फत शेतात सौर पॅनेल व पंपाची उभारणी केली जाते.' }
    ],
    faqs: [
      {
        question: 'How much do I need to pay for a 5HP Solar Pump?',
        questionMr: '५ एचपी सौर पंपासाठी शेतकऱ्याला किती पैसे भरावे लागतात?',
        answer: 'For General category farmers, only 10% of total cost (~₹22,000 to ₹25,000) is payable. For SC/ST farmers, only 5% contribution (~₹11,000) is required.',
        answerMr: 'सर्वसाधारण शेतकऱ्यांसाठी फक्त १०% हिस्सा (सुमारे ₹२२,०००) आणि एससी/एसटी प्रवर्गातील शेतकऱ्यांसाठी फक्त ५% हिस्सा भरावा लागतो.'
      }
    ]
  }
];

export const SERVICE_CATEGORIES = [
  { id: 'certificates', name: 'Get a Certificate', nameMr: 'प्रमाणपत्र मिळवा', icon: 'FileText', count: 48, desc: 'Income, Caste, Domicile, Birth & Revenue records' },
  { id: 'schemes', name: 'Apply for a Scheme', nameMr: 'शासकीय योजना', icon: 'Gift', count: 64, desc: 'Financial aid, subsidies, health & housing support' },
  { id: 'registration', name: 'Register Something', nameMr: 'नोंदणी करा', icon: 'PenTool', count: 32, desc: 'Employment, marriage, property, society & trusts' },
  { id: 'permissions', name: 'Get a Permission / NOC', nameMr: 'परवानगी / ना-हरकत', icon: 'Building2', count: 29, desc: 'Construction, tree cutting, sound & event permits' },
  { id: 'student', name: 'Student Services', nameMr: 'विद्यार्थी सेवा', icon: 'GraduationCap', count: 24, desc: 'MahaDBT scholarships, exam concessions, hostel admission' },
  { id: 'farmer', name: 'Farmer Services', nameMr: 'शेतकरी सेवा', icon: 'Sprout', count: 38, desc: '7/12 records, crop insurance, solar pumps, krushi yojana' },
  { id: 'family', name: 'Family & Senior Citizen', nameMr: 'कुटुंब व ज्येष्ठ नागरिक', icon: 'Users', count: 22, desc: 'Ration card, senior citizen cards, pension, maternity' },
  { id: 'business', name: 'Business & Trade', nameMr: 'उद्योग व व्यवसाय', icon: 'Store', count: 35, desc: 'Gumasta license, factory permits, trade registrations' }
];
