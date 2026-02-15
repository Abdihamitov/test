// Mock data for the digital_med application

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  clinicId: string;
  experience: number;
  rating: number;
  photo: string;
  price: number;
  availableSlots: string[];
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  photo: string;
  rating: number;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  patientName: string;
  clinicName: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  specialization: string;
}

export const clinics: Clinic[] = [
  {
    id: '1',
    name: 'Центральная городская клиника',
    address: 'ул. Чуй, 45, Бишкек',
    phone: '+996 312 123-456',
    photo: 'medical-clinic-building',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'МедЦентр Здоровье',
    address: 'пр. Манаса, 12, Бишкек',
    phone: '+996 312 234-567',
    photo: 'modern-hospital-exterior',
    rating: 4.6,
  },
  {
    id: '3',
    name: 'Клиника Семейный Доктор',
    address: 'ул. Ибраимова, 23, Бишкек',
    phone: '+996 312 345-678',
    photo: 'healthcare-center-building',
    rating: 4.9,
  },
];

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Асанов Нурбек Эркинович',
    specialization: 'Кардиолог',
    clinicId: '1',
    experience: 15,
    rating: 4.9,
    photo: 'male-doctor-cardiology',
    price: 3500,
    availableSlots: ['09:00', '10:00', '14:00', '16:00'],
  },
  {
    id: '2',
    name: 'Токтогулова Айгуль Бакытовна',
    specialization: 'Терапевт',
    clinicId: '1',
    experience: 12,
    rating: 4.7,
    photo: 'female-doctor-general',
    price: 2500,
    availableSlots: ['08:00', '11:00', '15:00', '17:00'],
  },
  {
    id: '3',
    name: 'Иванов Дмитрий Владимирович',
    specialization: 'Невролог',
    clinicId: '2',
    experience: 20,
    rating: 4.8,
    photo: 'male-neurologist-doctor',
    price: 4000,
    availableSlots: ['09:30', '12:00', '14:30', '16:30'],
  },
  {
    id: '4',
    name: 'Касымова Гульнара Азаматовна',
    specialization: 'Педиатр',
    clinicId: '2',
    experience: 10,
    rating: 4.9,
    photo: 'female-pediatrician-doctor',
    price: 3000,
    availableSlots: ['08:30', '10:30', '13:00', '15:30'],
  },
  {
    id: '5',
    name: 'Кадыров Эрлан Токтосунович',
    specialization: 'Хирург',
    clinicId: '3',
    experience: 18,
    rating: 4.8,
    photo: 'male-surgeon-doctor',
    price: 5000,
    availableSlots: ['10:00', '13:00', '15:00'],
  },
  {
    id: '6',
    name: 'Султанова Жамиля Маратовна',
    specialization: 'Дерматолог',
    clinicId: '3',
    experience: 8,
    rating: 4.6,
    photo: 'female-dermatologist-doctor',
    price: 3200,
    availableSlots: ['09:00', '11:30', '14:00', '16:00'],
  },
  {
    id: '7',
    name: 'Бакиров Азамат Жолдошбекович',
    specialization: 'ЛОР',
    clinicId: '1',
    experience: 14,
    rating: 4.7,
    photo: 'male-doctor-general',
    price: 2800,
    availableSlots: ['09:00', '12:00', '15:00', '17:00'],
  },
  {
    id: '8',
    name: 'Акматова Айнура Кубатовна',
    specialization: 'Офтальмолог',
    clinicId: '2',
    experience: 11,
    rating: 4.8,
    photo: 'female-doctor-general',
    price: 3300,
    availableSlots: ['08:30', '10:30', '14:00', '16:30'],
  },
];

export const appointments: Appointment[] = [
  {
    id: '1',
    doctorId: '1',
    doctorName: 'Асанов Нурбек Эркинович',
    patientId: 'patient1',
    patientName: 'Бекжан Кадыров',
    clinicName: 'Центральная городская клиника',
    date: '2026-02-20',
    time: '10:00',
    status: 'scheduled',
    specialization: 'Кардиолог',
  },
  {
    id: '2',
    doctorId: '2',
    doctorName: 'Токтогулова Айгуль Бакытовна',
    patientId: 'patient1',
    patientName: 'Бекжан Кадыров',
    clinicName: 'Центральная городская клиника',
    date: '2026-02-18',
    time: '11:00',
    status: 'scheduled',
    specialization: 'Терапевт',
  },
  {
    id: '3',
    doctorId: '1',
    doctorName: 'Асанов Нурбек Эркинович',
    patientId: 'patient2',
    patientName: 'Айнур Сатыбалдиева',
    clinicName: 'Центральная городская клиника',
    date: '2026-02-16',
    time: '14:00',
    status: 'completed',
    specialization: 'Кардиолог',
  },
  {
    id: '4',
    doctorId: '4',
    doctorName: 'Касымова Гульнара Азаматовна',
    patientId: 'patient3',
    patientName: 'Марат Токтосунов',
    clinicName: 'МедЦентр Здоровье',
    date: '2026-02-22',
    time: '10:30',
    status: 'scheduled',
    specialization: 'Педиатр',
  },
];

export const specializations = [
  'Кардиолог',
  'Терапевт',
  'Невролог',
  'Педиатр',
  'Хирург',
  'Дерматолог',
  'Офтальмолог',
  'ЛОР',
  'Гинеколог',
  'Уролог',
];