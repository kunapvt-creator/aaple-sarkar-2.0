import { ApplicationRecord, CertificateRecord, WalletDocument, NotificationItem } from '../types';

export const INITIAL_USER = {
  id: 'usr-mh-8921',
  name: 'Rajesh Suresh Patil',
  nameMr: 'राजेश सुरेश पाटील',
  email: 'rajesh.patil@example.com',
  phone: '+91 98230 45678',
  aadhaarMasked: 'XXXX XXXX 4892',
  district: 'Pune',
  districtMr: 'पुणे',
  taluka: 'Haveli',
  talukaMr: 'हवेली',
  village: 'Hadapsar',
  villageMr: 'हडपसर',
  digiLockerLinked: true,
  archetype: 'student' as const,
};

export const INITIAL_APPLICATIONS: ApplicationRecord[] = [
  {
    id: 'MH-REV-2026-89421',
    serviceId: 'income-certificate',
    serviceName: 'Income Certificate',
    serviceNameMr: 'उत्पन्नाचा दाखला',
    category: 'certificates',
    appliedDate: '28 Aug 2026',
    expectedDate: '02 Sep 2026',
    status: 'officer_review',
    health: 'on_track',
    progressPercentage: 65,
    applicantName: 'Rajesh Suresh Patil',
    applicantAadhaarMasked: 'XXXX XXXX 4892',
    amountPaid: 33.60,
    receiptNumber: 'MH-RCP-2026-90412',
    formData: {
      annualIncome: '₹1,80,000',
      purpose: 'Higher Education Scholarship (Engineering Admission)',
      fatherName: 'Suresh Ananda Patil',
      occupation: 'Agriculture & Small Trade',
      rationCardNo: 'RC-PUN-892103'
    },
    timeline: [
      {
        stage: 'Application Submitted',
        stageMr: 'अर्ज सादर केला',
        status: 'completed',
        date: '28 Aug 2026, 10:15 AM',
        remarks: 'Form submitted and payment of ₹33.60 confirmed.',
        remarksMr: 'अर्ज सादर झाला असून ₹३३.६० पेमेंट यशस्वी झाले आहे.'
      },
      {
        stage: 'Documents Verified via DigiLocker',
        stageMr: 'कागदपत्रे पडताळली',
        status: 'completed',
        date: '29 Aug 2026, 02:40 PM',
        officerName: 'Smt. Anjali Kulkarni',
        officerDesignation: 'Circle Officer / Talathi, Haveli',
        remarks: 'Aadhaar, Ration Card and Income declaration verified online.',
        remarksMr: 'आधार व उत्पन्नाची कागदपत्रे डिजिटल पद्धतीने तपासली.'
      },
      {
        stage: 'Officer Review & Desk Scrutiny',
        stageMr: 'अधिकारी तपासणी व मंजुरी',
        status: 'current',
        date: '31 Aug 2026, 09:30 AM',
        officerName: 'Shri S. R. Deshmukh',
        officerDesignation: 'Nayab Tehsildar, Haveli Tehsil Office',
        location: 'Haveli Tehsil Office, Pune',
        remarks: 'Application under final digital review for certificate sanction.',
        remarksMr: 'दाखला मंजुरीसाठी नायब तहसीलदारांकडे अंतिम टप्प्यात आहे.'
      },
      {
        stage: 'Digital Signature & Approval',
        stageMr: 'डिजिटल स्वाक्षरी व मंजुरी',
        status: 'pending',
        remarks: 'Tehsildar will digitally affix DSC token.',
        remarksMr: 'तहसीलदार डिजिटल स्वाक्षरी करतील.'
      },
      {
        stage: 'Certificate Ready for Download',
        stageMr: 'दाखला डाऊनलोडसाठी उपलब्ध',
        status: 'pending',
        remarks: 'Will be available in Certificate Vault with QR verification.',
        remarksMr: 'प्रमाणपत्र व्हॉल्टमध्ये उपलब्ध होईल.'
      }
    ]
  },
  {
    id: 'MH-SJC-2026-44129',
    serviceId: 'caste-certificate',
    serviceName: 'Caste Certificate (OBC Category)',
    serviceNameMr: 'जात प्रमाणपत्र (इमाव प्रवर्ग)',
    category: 'certificates',
    appliedDate: '24 Aug 2026',
    expectedDate: '01 Sep 2026',
    status: 'action_required',
    health: 'action_required',
    progressPercentage: 45,
    applicantName: 'Rajesh Suresh Patil',
    applicantAadhaarMasked: 'XXXX XXXX 4892',
    amountPaid: 45.00,
    receiptNumber: 'MH-RCP-2026-78219',
    actionNote: 'Please upload clear scan of Grandfather’s 1967 School Leaving Certificate / Primary School extract showing caste entry.',
    actionNoteMr: 'कृपया आजोबांच्या १९६७ च्या शाळा सोडल्याच्या दाखल्याची जात नोंद असलेली स्पष्ट प्रत जोडा.',
    formData: {
      casteCategory: 'OBC (Other Backward Class)',
      subCaste: 'Kunbi (कुणबी)',
      fatherCaste: 'Kunbi',
      relativeCasteCertNo: 'MH-CAS-2018-9982'
    },
    timeline: [
      {
        stage: 'Application Submitted',
        stageMr: 'अर्ज सादर केला',
        status: 'completed',
        date: '24 Aug 2026, 11:20 AM',
        remarks: 'Application and family tree submitted.',
        remarksMr: 'अर्ज व वंशावळ सादर झाली.'
      },
      {
        stage: 'Desk Scrutiny - Document Clarification',
        stageMr: 'कागदपत्र तपासणी - पूर्तता आवश्यक',
        status: 'warning',
        date: '27 Aug 2026, 04:15 PM',
        officerName: 'Shri V. M. Shinde',
        officerDesignation: 'Scrutiny Officer, SDO Office Pune',
        remarks: 'Historical lineage document prior to 1967 requires clearer scan.',
        remarksMr: '१९६७ पूर्वीचा जात नोंद असलेला जुना दाखला पुन्हा अपलोड करा.'
      },
      {
        stage: 'SDO / Deputy Collector Order',
        stageMr: 'उपविभागीय अधिकारी आदेश',
        status: 'pending'
      },
      {
        stage: 'Certificate Ready',
        stageMr: 'दाखला तयार',
        status: 'pending'
      }
    ]
  },
  {
    id: 'MH-AGR-2026-11094',
    serviceId: 'pm-fasal-bima',
    serviceName: 'Crop Insurance (1 Rupee Fasal Bima - Kharif)',
    serviceNameMr: '१ रुपयात पीक विमा (खरीप हंगाम)',
    category: 'farmer',
    appliedDate: '15 Jul 2026',
    expectedDate: '16 Jul 2026',
    status: 'certificate_ready',
    health: 'on_track',
    progressPercentage: 100,
    applicantName: 'Rajesh Suresh Patil',
    applicantAadhaarMasked: 'XXXX XXXX 4892',
    amountPaid: 1.00,
    receiptNumber: 'MH-PMFBY-2026-44910',
    certificateId: 'CERT-PMFBY-2026-9912',
    formData: {
      crop: 'Soybean (सोयाबीन)',
      surveyNo: 'Gat No. 142/2A',
      acreage: '2.50 Hectare',
      sumInsured: '₹1,25,000'
    },
    timeline: [
      {
        stage: 'Application & ₹1 Payment',
        stageMr: 'अर्ज व ₹१ पेमेंट',
        status: 'completed',
        date: '15 Jul 2026, 09:00 AM'
      },
      {
        stage: 'Land & Sowing Record Matched',
        stageMr: 'ई-पीक पाहणी नोंद तपासली',
        status: 'completed',
        date: '15 Jul 2026, 02:00 PM'
      },
      {
        stage: 'Policy Issued with Insurance Seal',
        stageMr: 'विमा पॉलिसी जारी झाली',
        status: 'completed',
        date: '16 Jul 2026, 11:30 AM'
      }
    ]
  }
];

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'CERT-DOM-2025-10492',
    certificateNumber: 'MH-DOM-2025-PUN-09124',
    serviceName: 'Age, Nationality & Domicile Certificate',
    serviceNameMr: 'वय, राष्ट्रीयत्व आणि अधिवास प्रमाणपत्र',
    beneficiaryName: 'Rajesh Suresh Patil',
    beneficiaryNameMr: 'राजेश सुरेश पाटील',
    issuedDate: '14 Nov 2025',
    validUntil: 'Lifetime (Permanent)',
    issuingAuthority: 'Sub-Divisional Officer, Haveli Sub-Division, Pune',
    issuingAuthorityMr: 'उपविभागीय अधिकारी, हवेली उपविभाग, पुणे',
    district: 'Pune',
    taluka: 'Haveli',
    qrCodeUrl: 'https://aaplesarkar.mahaonline.gov.in/verify/MH-DOM-2025-PUN-09124',
    digitalSignatureHash: 'SHA256: 8f9c2d1b7e4a50c883e60129bc5f0412e8b7d91a',
    applicationId: 'AS-2025-88129'
  },
  {
    id: 'CERT-INC-2025-66712',
    certificateNumber: 'MH-INC-2025-PUN-44819',
    serviceName: 'Income Certificate (FY 2025-26)',
    serviceNameMr: 'उत्पन्नाचा दाखला (आर्थिक वर्ष २०२५-२६)',
    beneficiaryName: 'Rajesh Suresh Patil',
    beneficiaryNameMr: 'राजेश सुरेश पाटील',
    issuedDate: '12 May 2025',
    validUntil: '31 Mar 2026',
    issuingAuthority: 'Tehsildar Haveli, Pune',
    issuingAuthorityMr: 'तहसीलदार हवेली, पुणे',
    district: 'Pune',
    taluka: 'Haveli',
    qrCodeUrl: 'https://aaplesarkar.mahaonline.gov.in/verify/MH-INC-2025-PUN-44819',
    digitalSignatureHash: 'SHA256: 3a7f8e91c50b4412a83e091bc7d6210f92b4a18c',
    applicationId: 'AS-2025-33109'
  },
  {
    id: 'CERT-PMFBY-2026-9912',
    certificateNumber: 'PMFBY-MH-KHARIF-2026-78891',
    serviceName: 'Crop Insurance Policy Certificate (Kharif 2026)',
    serviceNameMr: 'पीक विमा संरक्षण पावती (खरीप २०२६)',
    beneficiaryName: 'Rajesh Suresh Patil',
    beneficiaryNameMr: 'राजेश सुरेश पाटील',
    issuedDate: '16 Jul 2026',
    validUntil: '31 Dec 2026',
    issuingAuthority: 'Department of Agriculture, Govt of Maharashtra',
    issuingAuthorityMr: 'कृषी विभाग, महाराष्ट्र शासन',
    district: 'Pune',
    taluka: 'Haveli',
    qrCodeUrl: 'https://aaplesarkar.mahaonline.gov.in/verify/PMFBY-MH-2026-78891',
    digitalSignatureHash: 'SHA256: 9e102bc45f8a7d189c4456e7192a013b67cd45e2',
    applicationId: 'MH-AGR-2026-11094'
  },
  {
    id: 'CERT-712-2026-0041',
    certificateNumber: 'MAHABHUMI-712-PUN-HAV-1422A',
    serviceName: 'Digitally Signed 7/12 Extract (Gat No. 142/2A)',
    serviceNameMr: 'डिजिटल स्वाक्षरीत ७/१२ उतारा (गट क्र. १४२/२अ)',
    beneficiaryName: 'Suresh Ananda Patil & Rajesh Suresh Patil',
    beneficiaryNameMr: 'सुरेश आनंदा पाटील व राजेश सुरेश पाटील',
    issuedDate: '20 Aug 2026',
    validUntil: 'Current Certified Record',
    issuingAuthority: 'Mahabhumi Digital Land Records Portal',
    issuingAuthorityMr: 'महाभूमी डिजिटल भूमी अभिलेख पोर्टल',
    district: 'Pune',
    taluka: 'Haveli',
    qrCodeUrl: 'https://mahabhumi.gov.in/verify/712-PUN-HAV-1422A',
    digitalSignatureHash: 'SHA256: 44b1c8e90a21f7d56e9c3014ab8f2910cd47e62a',
    applicationId: 'MAHABHUMI-2026-901'
  }
];

export const INITIAL_WALLET_DOCUMENTS: WalletDocument[] = [
  {
    id: 'doc-w-1',
    key: 'aadhaar',
    name: 'Aadhaar Card (UIDAI Verified)',
    nameMr: 'आधार कार्ड (UIDAI सत्यापित)',
    documentNumberMasked: 'XXXX-XXXX-4892',
    issuer: 'Unique Identification Authority of India (UIDAI)',
    uploadedDate: '10 Jan 2026',
    status: 'verified',
    fileSize: '412 KB',
    fileType: 'PDF / XML',
    verificationSource: 'DigiLocker'
  },
  {
    id: 'doc-w-2',
    key: 'pan',
    name: 'Permanent Account Number (PAN)',
    nameMr: 'पॅन कार्ड',
    documentNumberMasked: 'ABCXXXX78K',
    issuer: 'Income Tax Department of India',
    uploadedDate: '10 Jan 2026',
    status: 'verified',
    fileSize: '240 KB',
    fileType: 'PDF',
    verificationSource: 'DigiLocker'
  },
  {
    id: 'doc-w-3',
    key: 'address_proof',
    name: 'MSEDCL Electricity Bill & Ration Card',
    nameMr: 'महावितरण वीज बिल व रेशन कार्ड',
    documentNumberMasked: 'CON-092184910',
    issuer: 'MSEDCL Pune Rural',
    uploadedDate: '05 Feb 2026',
    status: 'verified',
    fileSize: '1.2 MB',
    fileType: 'PDF',
    verificationSource: 'Govt Database'
  },
  {
    id: 'doc-w-4',
    key: 'photo',
    name: 'Applicant Passport Photograph (White Background)',
    nameMr: 'अर्जदाराचे पासपोर्ट आकाराचे छायाचित्र',
    documentNumberMasked: 'PHOTO-RAJESH-2026.JPG',
    issuer: 'Uploaded & Facial Validated',
    uploadedDate: '15 Jan 2026',
    status: 'verified',
    fileSize: '185 KB',
    fileType: 'JPG',
    verificationSource: 'Self-Attested'
  },
  {
    id: 'doc-w-5',
    key: 'school_lc',
    name: 'Secondary School Leaving Certificate (SSC T.C.)',
    nameMr: 'माध्यमिक शाळा सोडल्याचा दाखला (टी.सी.)',
    documentNumberMasked: 'LC-SSC-2023-8812',
    issuer: 'Maharashtra State Board of Secondary & Higher Secondary Education',
    uploadedDate: '20 Jan 2026',
    status: 'verified',
    fileSize: '890 KB',
    fileType: 'PDF',
    verificationSource: 'DigiLocker'
  },
  {
    id: 'doc-w-6',
    key: 'land_712',
    name: 'Digitally Certified 7/12 Land Record (Gat 142/2A)',
    nameMr: 'डिजिटल स्वाक्षरीत ७/१२ उतारा',
    documentNumberMasked: '712-PUN-HAV-1422A',
    issuer: 'Mahabhumi Revenue Portal',
    uploadedDate: '20 Aug 2026',
    status: 'verified',
    fileSize: '650 KB',
    fileType: 'PDF',
    verificationSource: 'Govt Database'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Income Certificate in Final Review',
    titleMr: 'उत्पन्नाचा दाखला अंतिम टप्प्यात',
    message: 'Your Income Certificate application (MH-REV-2026-89421) is under review by Nayab Tehsildar. Expected issue by tomorrow.',
    messageMr: 'तुमचा उत्पन्नाचा दाखला (MH-REV-2026-89421) नायब तहसीलदारांकडे अंतिम तपासणीसाठी आहे. उद्यापर्यंत मिळण्याची शक्यता आहे.',
    type: 'info',
    timestamp: '2 hours ago',
    read: false,
    applicationId: 'MH-REV-2026-89421'
  },
  {
    id: 'notif-2',
    title: 'Action Required: Caste Certificate Proof',
    titleMr: 'पूर्तता आवश्यक: जात प्रमाणपत्र पुरावा',
    message: 'SDO Office Pune requested a clear scan of Grandfather’s 1967 Leaving Certificate for Application MH-SJC-2026-44129.',
    messageMr: 'पुणे उपविभागीय अधिकारी कार्यालयाने अर्ज MH-SJC-2026-44129 साठी १९६७ च्या शाळा सोडल्याच्या दाखल्याची स्पष्ट प्रत मागितली आहे.',
    type: 'action_required',
    timestamp: 'Yesterday',
    read: false,
    applicationId: 'MH-SJC-2026-44129'
  },
  {
    id: 'notif-3',
    title: 'Crop Insurance Policy Ready!',
    titleMr: 'पीक विमा संरक्षण पावती तयार!',
    message: 'Your Kharif Season Crop Insurance receipt (PMFBY-MH-KHARIF-2026-78891) is ready to download from your Vault.',
    messageMr: 'तुमची खरीप पीक विमा संरक्षण पावती (PMFBY-MH-KHARIF-2026-78891) व्हॉल्टमधून डाऊनलोड करण्यासाठी तयार आहे.',
    type: 'success',
    timestamp: '3 days ago',
    read: true,
    applicationId: 'MH-AGR-2026-11094'
  }
];
