export type Language = 'en' | 'mr';

export type UserArchetype = 'general' | 'student' | 'farmer' | 'senior' | 'business' | 'family';

export interface ServiceItem {
  id: string;
  name: string;
  nameMr: string;
  category: ServiceCategory;
  department: string;
  departmentMr: string;
  subDepartment?: string;
  subDepartmentMr?: string;
  issuingAuthority?: string;
  issuingAuthorityMr?: string;
  tagline: string;
  taglineMr: string;
  description: string;
  descriptionMr: string;
  simplifiedExplanation: string;
  simplifiedExplanationMr: string;
  processingDays: number;
  fee: number;
  convenienceFee: number;
  deliveryMode: 'Online' | 'Offline' | 'Doorstep';
  popular?: boolean;
  featuredFor?: UserArchetype[];
  validity: string;
  validityMr: string;
  eligibility: string[];
  eligibilityMr: string[];
  eligibilityCriteria?: string[];
  eligibilityCriteriaMr?: string[];
  requiredDocuments: {
    id: string;
    name: string;
    nameMr: string;
    mandatory: boolean;
    walletKey?: string;
  }[];
  steps: {
    step: number;
    title: string;
    titleMr: string;
    desc: string;
    descMr: string;
  }[];
  stepsMr?: string[];
  faqs: {
    question: string;
    questionMr: string;
    answer: string;
    answerMr: string;
  }[];
}

export type ServiceCategory = 
  | 'certificates'
  | 'schemes'
  | 'registration'
  | 'permissions'
  | 'student'
  | 'farmer'
  | 'family'
  | 'business'
  | 'revenue'
  | 'urban';

export type ApplicationStatus = 
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'documents_verified'
  | 'officer_review'
  | 'action_required'
  | 'approved'
  | 'rejected'
  | 'certificate_ready';

export interface ApplicationTimelineEvent {
  stage: string;
  stageMr: string;
  status: 'completed' | 'current' | 'in_progress' | 'pending' | 'warning';
  date?: string;
  officerName?: string;
  officerDesignation?: string;
  location?: string;
  remarks?: string;
  remarksMr?: string;
}

export interface ApplicationRecord {
  id: string;
  serviceId: string;
  serviceName: string;
  serviceNameMr: string;
  department?: string;
  departmentMr?: string;
  category?: ServiceCategory;
  appliedDate: string;
  expectedDate?: string;
  expectedCompletionDate?: string;
  status: ApplicationStatus;
  health?: 'on_track' | 'action_required' | 'delayed';
  progressPercentage?: number;
  applicantName?: string;
  applicantAadhaarMasked?: string;
  currentStage?: string;
  currentOfficer?: string;
  slaDaysRemaining?: number;
  feePaid?: number;
  formData?: Record<string, any>;
  timeline: ApplicationTimelineEvent[];
  certificateId?: string;
  receiptNumber?: string;
  amountPaid?: number;
  actionNote?: string;
  actionNoteMr?: string;
}

export interface CertificateRecord {
  id: string;
  certificateNumber: string;
  serviceName: string;
  serviceNameMr: string;
  beneficiaryName: string;
  beneficiaryNameMr: string;
  issuedDate: string;
  validUntil: string;
  issuingAuthority: string;
  issuingAuthorityMr: string;
  district: string;
  taluka: string;
  qrCodeUrl: string;
  digitalSignatureHash: string;
  downloadUrl?: string;
  applicationId: string;
}

export interface WalletDocument {
  id: string;
  key?: string;
  name: string;
  nameMr: string;
  type?: string;
  documentNumber?: string;
  documentNumberMasked?: string;
  issuer?: string;
  uploadedDate: string;
  status: 'verified' | 'uploaded' | 'expiring_soon';
  fileSize?: string;
  fileType?: string;
  verificationSource?: 'DigiLocker' | 'Self-Attested' | 'Govt Database';
}

export interface NotificationItem {
  id: string;
  title: string;
  titleMr?: string;
  message: string;
  messageMr?: string;
  type: 'status_update' | 'success' | 'action_required' | 'info' | 'system';
  time?: string;
  timestamp?: string;
  read: boolean;
  actionUrl?: string;
  applicationId?: string;
}

export interface SewaKendra {
  id: string;
  name: string;
  nameMr: string;
  address: string;
  addressMr: string;
  district: string;
  taluka: string;
  pincode: string;
  distanceKm: number;
  phone: string;
  timing: string;
  timingMr: string;
  servicesOfferedCount?: number;
  servicesOffered?: string[];
  operatorName: string;
  latitude?: number;
  longitude?: number;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface AccessibilitySettings {
  fontScale: number;
  highContrast: boolean;
  screenReaderActive?: boolean;
  reducedMotion: boolean;
  dyslexiaFont: boolean;
  keyboardNavActive: boolean;
  soundFeedback: boolean;
}

export type ActiveView = 
  | 'home'
  | 'services'
  | 'service_finder'
  | 'service_detail'
  | 'service_details'
  | 'eligibility_checker'
  | 'application_form'
  | 'payment'
  | 'application_success'
  | 'track_application'
  | 'dashboard'
  | 'my_applications'
  | 'my_certificates'
  | 'my_documents'
  | 'notifications'
  | 'sewa_kendra'
  | 'help_center'
  | 'ux_showcase';
