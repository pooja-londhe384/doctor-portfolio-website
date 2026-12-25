export interface Specialization {
  id: string;
  title: string;
  description: string;
  focusAreas: string;
  icon: 'stethoscope' | 'heart' | 'shield' | 'baby' | 'bone';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  category: string;
  title: string;
  institution: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  visitType: string;
}

export const DOCTOR_PROFILE = {
  name: 'Dr. Priya Sharma',
  shortTitle: 'Internal Medicine · Primary Care',
  tagline: 'Your Health, Our Priority.',
  welcome:
    'Compassionate, evidence-guided medical care tailored to individuals and families. Explore areas of practice, schedule a consultation, or reach out with any questions about your visit.',
  heroImage: '/src/assets/images/hero_doctor_portrait_1798206339559.jpg',
  clinicImage: '/src/assets/images/clinic_interior_space_1798206340260.jpg',
  aboutIntro:
    'This sample profile introduces a patient-first physician committed to clear communication, preventive medicine, and calm, attentive consultations. Every appointment is structured to give patients unhurried time to discuss concerns, review health history, and agree on practical next steps.',
  highlights: [
    { label: 'Placeholder Experience', value: '12+ Years' },
    { label: 'Areas of Focus', value: '5 Specialties' },
    { label: 'Appointment Length', value: '30–45 Min' },
    { label: 'Clinic Days', value: 'Mon – Sat' },
  ],
  aboutDetails: [
    {
      heading: 'Educational Qualifications',
      content: 'MD in Internal Medicine · Sample Medical University (placeholder degree details).',
    },
    {
      heading: 'Medical Experience',
      content: 'Hospital and outpatient primary care experience · Sample Regional Medical Center (placeholder).',
    },
    {
      heading: 'Professional Achievements',
      content: 'Clinical education initiatives and patient care recognitions (replace with verified achievements).',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Specializations', href: '#specializations' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const SPECIALIZATIONS: Specialization[] = [
  {
    id: 'general-medicine',
    title: 'General Medicine',
    description:
      'Comprehensive primary care for everyday illnesses, chronic condition management, and long-term wellness planning.',
    focusAreas: 'Routine care · Chronic conditions · Referrals',
    icon: 'stethoscope',
  },
  {
    id: 'cardiology',
    title: 'Cardiology',
    description:
      'Heart health evaluations, blood pressure monitoring, lipid screening, and preventive cardiovascular risk guidance.',
    focusAreas: 'Heart screening · Blood pressure · Risk review',
    icon: 'heart',
  },
  {
    id: 'dermatology',
    title: 'Dermatology',
    description:
      'Initial evaluation and treatment guidance for common skin concerns, rashes, allergic reactions, and sun protection.',
    focusAreas: 'Skin checks · Allergies · Everyday care',
    icon: 'shield',
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    description:
      'Supportive, gentle consultations for children and adolescents covering growth monitoring, common infections, and guidance for parents.',
    focusAreas: 'Growth checks · Family care · Preventive visits',
    icon: 'baby',
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics',
    description:
      'Assessment of joint pain, posture-related discomfort, minor sprains, and rehabilitation referrals for active daily living.',
    focusAreas: 'Joint pain · Mobility · Injury triage',
    icon: 'bone',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'General Health Checkups',
    description:
      'Structured annual and routine physical exams covering vitals, baseline lab reviews, and overall health assessments.',
    duration: '45 min consultation',
  },
  {
    number: '02',
    title: 'Patient Consultation',
    description:
      'Dedicated one-on-one visits designed to listen carefully to symptoms, answer questions clearly, and outline next steps.',
    duration: '30 min consultation',
  },
  {
    number: '03',
    title: 'Preventive Healthcare',
    description:
      'Early risk screenings, immunization discussions, and personalized lifestyle adjustments to support lasting vitality.',
    duration: '40 min consultation',
  },
  {
    number: '04',
    title: 'Medical Diagnosis',
    description:
      'Thoughtful clinical evaluations paired with targeted diagnostic recommendations to identify underlying causes accurately.',
    duration: '35 min consultation',
  },
  {
    number: '05',
    title: 'Health Advice',
    description:
      'Practical, evidence-informed guidance on nutrition, sleep, stress management, and day-to-day medication questions.',
    duration: '25 min follow-up',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'degree',
    period: 'Year – Year',
    category: 'Medical Degree',
    title: 'Bachelor of Medicine & Surgery (MBBS) / MD',
    institution: 'Sample Medical University · Placeholder Institution',
    description:
      'Foundational medical education and clinical rotations across internal medicine, surgery, and community health. Replace with verified degree details.',
  },
  {
    id: 'specialization',
    period: 'Year – Year',
    category: 'Specialization',
    title: 'Residency in Internal Medicine',
    institution: 'Sample Teaching Hospital · Placeholder Center',
    description:
      'Focused postgraduate training in adult primary care, preventive screening, and multi-system diagnostic care. Replace with actual residency details.',
  },
  {
    id: 'hospital',
    period: 'Year – Present',
    category: 'Hospital Experience',
    title: 'Attending Physician & Outpatient Consultant',
    institution: 'Sample Regional Medical Center · Placeholder Clinic',
    description:
      'Leading daily outpatient consultations, collaborative specialist referrals, and continuity-of-care programs for individuals and families.',
  },
  {
    id: 'certifications',
    period: 'Updated Annually',
    category: 'Professional Certifications',
    title: 'Board & Clinical Life Support Certifications',
    institution: 'Sample Medical Board · Placeholder Credential',
    description:
      'Placeholder entry for active medical licensure, continuing medical education (CME), and clinical certification records.',
  },
];

export const CONSULTATION_TYPES = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Pediatrics',
  'Orthopedics',
  'General Health Checkup',
  'Preventive Healthcare',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    quote:
      'Sample review text illustrating patient feedback about unhurried appointments, clear explanations, and feeling genuinely heard during a routine checkup.',
    author: 'Sample Patient A',
    visitType: 'General Medicine · Placeholder Review',
  },
  {
    id: 'review-2',
    quote:
      'Sample review text showing how a patient might describe calm guidance, practical preventive health steps, and thoughtful follow-up communication.',
    author: 'Sample Patient B',
    visitType: 'Preventive Healthcare · Placeholder Review',
  },
  {
    id: 'review-3',
    quote:
      'Sample review text demonstrating appreciation for a welcoming clinic atmosphere, minimal wait times, and respectful family-focused consultations.',
    author: 'Sample Patient C',
    visitType: 'Patient Consultation · Placeholder Review',
  },
];

export const CONTACT_INFO = {
  address: '123 Sample Medical Plaza, Suite 400, Placeholder City, ST 00000',
  phone: '+1 (555) 010-2030',
  email: 'clinic@example-domain.com',
  hours: [
    { day: 'Monday – Friday', time: '08:30 AM – 05:30 PM' },
    { day: 'Saturday', time: '09:00 AM – 01:00 PM' },
    { day: 'Sunday', time: 'Closed (Emergency: Local Services)' },
  ],
};
