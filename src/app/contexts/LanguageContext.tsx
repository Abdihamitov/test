import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'ru' | 'ky' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  ru: {
    // Header
    'header.doctors': 'Врачи',
    'header.clinics': 'Клиники',
    'header.login': 'Войти',
    'header.cabinet': 'Личный кабинет',
    'header.appointments': 'Мои записи',
    'header.logout': 'Выйти',
    
    // Home
    'home.title': 'Здоровье начинается с правильного выбора',
    'home.subtitle': 'Запишитесь к лучшим врачам Кыргызстана онлайн',
    'home.search': 'Найти врача',
    'home.how_it_works': 'Как это работает',
    'home.step1_title': 'Выберите врача',
    'home.step1_desc': 'Найдите специалиста по нужной вам специализации',
    'home.step2_title': 'Запишитесь онлайн',
    'home.step2_desc': 'Выберите удобное время для визита',
    'home.step3_title': 'Получите помощь',
    'home.step3_desc': 'Посетите врача в назначенное время',
    'home.top_doctors': 'Топ врачи по рейтингу',
    'home.best_specialists': 'Лучшие специалисты, выбранные нашими пациентами',
    'home.view_all_doctors': 'Смотреть всех врачей',
    'home.qualified_doctors': 'Квалифицированных врачей',
    'home.online_booking': 'Онлайн запись',
    'home.satisfied_patients': 'Довольных пациентов',
    'home.average_rating': 'Средний рейтинг',
    'home.footer': '© 2026 Digital Med. Все права защищены.',
    
    // Login & Register
    'login.title': 'Войдите в свой личный кабинет',
    'login.heading': 'Вход',
    'login.patient': 'Пациент',
    'login.doctor': 'Врач',
    'login.email': 'Email',
    'login.password': 'Пароль',
    'login.phone': 'Телефон',
    'login.name': 'Имя',
    'login.surname': 'Фамилия',
    'login.login_patient': 'Войти как пациент',
    'login.login_doctor': 'Войти как врач',
    'login.no_account': 'Нет аккаунта?',
    'login.register': 'Зарегистрироваться',
    'login.have_account': 'Уже есть аккаунт?',
    'login.back_to_login': 'Войти',
    'login.join': 'Хотите присоединиться?',
    'login.submit_request': 'Оставить заявку',
    'login.back_home': 'Вернуться на главную',
    'login.fill_all_fields': 'Пожалуйста, заполните все поля',
    'login.login_success': 'Вы успешно вошли',
    'login.select_doctor_password': 'Пожалуйста, выберите врача и введите пароль',
    'login.doctor_not_found': 'Врач не найден',
    'login.select_doctor': 'Выберите врача',
    'login.select_from_list': 'Выберите из списка',
    'login.contact_admin': 'Обратитесь к администратору для регистрации врача',
    'login.fill_all_fields': 'Пожалуйста, заполните все поля',
    'login.login_success': 'Вы успешно вошли',
    'login.select_doctor_password': 'Пожалуйста, выберите врача и введите пароль',
    'login.doctor_not_found': 'Врач не найден',
    'login.select_doctor': 'Выберите врача',
    'login.select_from_list': 'Выберите из списка',
    'login.contact_admin': 'Обратитесь к администратору для регистрации врача',
    'register.title': 'Создайте свой аккаунт',
    'register.heading': 'Регистрация',
    'register.register_patient': 'Зарегистрироваться как пациент',
    'register.phone_placeholder': '+996 XXX XXX XXX',
    'register.name_placeholder': 'Введите ваше и��я',
    'register.surname_placeholder': 'Введите вашу фамилию',
    'register.email_placeholder': 'example@mail.com',
    'register.password_placeholder': '••••••••',
    'register.name_validation': 'Имя и фамилия должны содержать минимум 2 символа',
    'register.phone_format': 'Формат: +996 XXX XXX XXX',
    
    // Doctors
    'doctors.title': 'Наши врачи',
    'doctors.subtitle': 'Найдите лучших специалистов',
    'doctors.search': 'Поиск по имени...',
    'doctors.all_specialties': 'Все специальности',
    'doctors.all_clinics': 'Все клиники',
    'doctors.experience': 'Опыт работы',
    'doctors.years': 'лет',
    'doctors.book': 'Записаться',
    'doctors.found': 'Найдено врачей',
    'doctors.no_results': 'По вашему запросу ничего не найдено. Попробуйте изменить фильтры.',
    
    // Clinics
    'clinics.title': 'Наши клиники',
    'clinics.subtitle': 'Медицинские учреждения-партнеры',
    'clinics.search': 'Поиск клиник...',
    'clinics.phone': 'Телефон',
    'clinics.address': 'Адрес',
    'clinics.doctors': 'врачей',
    'clinics.view_doctors': 'Врачи клиники',
    
    // Dashboard
    'dashboard.upcoming': 'Предстоящие записи',
    'dashboard.history': 'История записей',
    'dashboard.no_appointments': 'У вас пока нет записей',
    'dashboard.cancel': 'Отменить',
    'dashboard.completed': 'Завершено',
    'dashboard.cancelled': 'Отменено',
    
    // Doctor Profile
    'doctor_profile.not_found': 'Врач не найден',
    'doctor_profile.back_list': 'Назад к списку',
    'doctor_profile.login_required': 'Пожалуйста, войдите как пациент для записи на прием',
    'doctor_profile.select_datetime': 'Пожалуйста, выберите дату и время приема',
    'doctor_profile.booking_success': 'Запись успешно создана! Вы можете посмотреть ее в личном кабинете.',
    'doctor_profile.reviews': '48 отзывов',
    'doctor_profile.experience': 'Стаж',
    'doctor_profile.years': 'лет',
    'doctor_profile.consultation_price': 'Стоимость приема',
    'doctor_profile.about_doctor': 'О враче',
    'doctor_profile.experienced': 'опытный',
    'doctor_profile.with_experience': 'С',
    'doctor_profile.years_of': 'летним стажем работы.',
    'doctor_profile.specializes': 'Специализируется на диагностике и лечении.',
    'doctor_profile.booking': 'Запись на прием',
    'doctor_profile.select_date': 'Выберите дату',
    'doctor_profile.available_time': 'Доступное время',
    'doctor_profile.book_now': 'Записаться на прием',
    'doctor_profile.agreement': 'Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных',
  },
  
  ky: {
    // Header
    'header.doctors': 'Дарыгерлер',
    'header.clinics': 'Клиникалар',
    'header.login': 'Кирүү',
    'header.cabinet': 'Жеке кабинет',
    'header.appointments': 'Менин жазылууларым',
    'header.logout': 'Чыгуу',
    
    // Home
    'home.title': 'Ден соолук туура тандоодон башталат',
    'home.subtitle': 'Кыргызстандын мыкты дарыгерлерине онлайн жазылыңыз',
    'home.search': 'Дарыгер табуу',
    'home.how_it_works': 'Бул кандай иштейт',
    'home.step1_title': 'Дарыгерди тандаңыз',
    'home.step1_desc': 'Сизге керек адистешүү боюнча дарыгер табыңыз',
    'home.step2_title': 'Онлайн жазылыңыз',
    'home.step2_desc': 'Өзүңүзгө ыңгайлуу убакытты тандаңыз',
    'home.step3_title': 'Жардам алыңыз',
    'home.step3_desc': 'Дайындалган убакта дарыгерге барыңыз',
    'home.top_doctors': 'Топ дарыгерлер рейтингё боюнча',
    'home.best_specialists': 'Биздин пациенттер тарабынан тандалган эң мыкты адистер',
    'home.view_all_doctors': 'Бардык дарыгерлерди көрүү',
    'home.qualified_doctors': 'Квалификациялуу дарыгерлер',
    'home.online_booking': 'Онлайн жазылуу',
    'home.satisfied_patients': 'Канаат болгон бейтаптар',
    'home.average_rating': 'Орточо рейтинги',
    'home.footer': '© 2026 Digital Med. Бардык укуктар корголгон.',
    
    // Login & Register
    'login.title': 'Жеке кабинетиңизге кириңиз',
    'login.heading': 'Кирүү',
    'login.patient': 'Бейтап',
    'login.doctor': 'Дарыгер',
    'login.email': 'Email',
    'login.password': 'Сырсөз',
    'login.phone': 'Телефон',
    'login.name': 'Аты',
    'login.surname': 'Фамилиясы',
    'login.login_patient': 'Бейтап катары кирүү',
    'login.login_doctor': 'Дарыгер катары кирүү',
    'login.no_account': 'Аккаунт жок бу?',
    'login.register': 'Катталуу',
    'login.have_account': 'Аккаунт бар бу?',
    'login.back_to_login': 'Кирүү',
    'login.join': 'Кошулгуңуз келеби?',
    'login.submit_request': 'Өтүнмө калтыруу',
    'login.back_home': 'Башкы бетке кайтуу',
    'login.fill_all_fields': 'Өтүнмөнүн бардык талааларды толтуруңуз',
    'login.login_success': 'Сиз ийгиликтүү кирдиңиз',
    'login.select_doctor_password': 'Өтүнмөнүн дарыгерди тандап, паролду киргизиңиз',
    'login.doctor_not_found': 'Дарыгер табылган жок',
    'login.select_doctor': 'Дарыгерди тандаңыз',
    'login.select_from_list': 'Тизмеден тандаңыз',
    'login.contact_admin': 'Дарыгерди катталоо үчүн администратор менен байланыш алыңыз',
    'register.title': 'Өз аккаунтуңузду түзүңүз',
    'register.heading': 'Каттоо',
    'register.register_patient': 'Бейтап катары каттоо',
    'register.phone_placeholder': '+996 XXX XXX XXX',
    'register.name_placeholder': 'Атыңызды киргизиңиз',
    'register.surname_placeholder': 'Фамилияңызды киргизиңиз',
    'register.email_placeholder': 'example@mail.com',
    'register.password_placeholder': '••••••••',
    'register.name_validation': 'Аты жана фамилиясы кеминде 2 символдон турушу керек',
    'register.phone_format': 'Формат: +996 XXX XXX XXX',
    
    // Doctors
    'doctors.title': 'Биздин дарыгерлер',
    'doctors.subtitle': 'Эң мыкты адистерди табыңыз',
    'doctors.search': 'Аты боюнча издөө...',
    'doctors.all_specialties': 'Бардык адистешүүлөр',
    'doctors.all_clinics': 'Бардык клиникалар',
    'doctors.experience': 'Иш тажрыйбасы',
    'doctors.years': 'жыл',
    'doctors.book': 'Жазылуу',
    'doctors.found': 'Табылган дарыгерлер',
    'doctors.no_results': 'Сиздин сурооңузга эч нерсе табылган жок. Фильтрлерди өзгөртүп көрүңүз.',
    
    // Clinics
    'clinics.title': 'Биздин клиникалар',
    'clinics.subtitle': 'Өнөктөш медициналык мекемелер',
    'clinics.search': 'Клиникаларды издөө...',
    'clinics.phone': 'Телефон',
    'clinics.address': 'Дарек',
    'clinics.doctors': 'дарыгерлер',
    'clinics.view_doctors': 'Клиниканын дарыгерлери',
    
    // Dashboard
    'dashboard.upcoming': 'Алдыдагы жазылуулар',
    'dashboard.history': 'Жазылуулардын тарыхы',
    'dashboard.no_appointments': 'Азырынча жазылууларыңыз жок',
    'dashboard.cancel': 'Жокко чыгаруу',
    'dashboard.completed': 'Аяктады',
    'dashboard.cancelled': 'Жокко чыгарылды',
    
    // Doctor Profile
    'doctor_profile.not_found': 'Дарыгер табылган жок',
    'doctor_profile.back_list': 'Тизмеге кайтуу',
    'doctor_profile.login_required': 'Өтүнмөнүн дарыгерге жазылуусу үчүн бейтап катары кириңиз',
    'doctor_profile.select_datetime': 'Өтүнмөнүн дарыгерге барык уктуктун датасын жана убакытын тандаңыз',
    'doctor_profile.booking_success': 'Жазылуу ийгиликтүү түзүлдү! Аны жеке кабинетиңизде көрүңүз.',
    'doctor_profile.reviews': '48 шилтемелер',
    'doctor_profile.experience': 'Тажрыйба',
    'doctor_profile.years': 'жыл',
    'doctor_profile.consultation_price': 'Консултациялык баасы',
    'doctor_profile.about_doctor': 'Дарыгер жөнүндө',
    'doctor_profile.experienced': 'тажрыйбалуу',
    'doctor_profile.with_experience': 'менен',
    'doctor_profile.years_of': 'жылдык тажрыйба.',
    'doctor_profile.specializes': 'Диагностика жана дарыланууга адистешкен.',
    'doctor_profile.booking': 'Жазылуу',
    'doctor_profile.select_date': 'Датаны тандаңыз',
    'doctor_profile.available_time': 'Жеткиликтүү убакыт',
    'doctor_profile.book_now': 'Жазылуу',
    'doctor_profile.agreement': 'Баскычка басуу менен, сиз жеке маалыматтарды иштетүүнүн шартына макулсуз.',
  },
  
  en: {
    // Header
    'header.doctors': 'Doctors',
    'header.clinics': 'Clinics',
    'header.login': 'Login',
    'header.cabinet': 'My Account',
    'header.appointments': 'My Appointments',
    'header.logout': 'Logout',
    
    // Home
    'home.title': 'Health starts with the right choice',
    'home.subtitle': 'Book the best doctors in Kyrgyzstan online',
    'home.search': 'Find a doctor',
    'home.how_it_works': 'How it works',
    'home.step1_title': 'Choose a doctor',
    'home.step1_desc': 'Find a specialist in the specialty you need',
    'home.step2_title': 'Book online',
    'home.step2_desc': 'Choose a convenient time for your visit',
    'home.step3_title': 'Get help',
    'home.step3_desc': 'Visit your doctor at the scheduled time',
    'home.top_doctors': 'Top rated doctors',
    'home.best_specialists': 'The best specialists, chosen by our patients',
    'home.view_all_doctors': 'View all doctors',
    'home.qualified_doctors': 'Qualified doctors',
    'home.online_booking': 'Online booking',
    'home.satisfied_patients': 'Satisfied patients',
    'home.average_rating': 'Average rating',
    'home.footer': '© 2026 Digital Med. All rights reserved.',
    
    // Login & Register
    'login.title': 'Login to your account',
    'login.heading': 'Login',
    'login.patient': 'Patient',
    'login.doctor': 'Doctor',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.phone': 'Phone',
    'login.name': 'First Name',
    'login.surname': 'Last Name',
    'login.login_patient': 'Login as patient',
    'login.login_doctor': 'Login as doctor',
    'login.no_account': "Don't have an account?",
    'login.register': 'Register',
    'login.have_account': 'Already have an account?',
    'login.back_to_login': 'Login',
    'login.join': 'Want to join?',
    'login.submit_request': 'Submit request',
    'login.back_home': 'Back to home',
    'login.fill_all_fields': 'Please fill in all fields',
    'login.login_success': 'You have successfully logged in',
    'login.select_doctor_password': 'Please select a doctor and enter password',
    'login.doctor_not_found': 'Doctor not found',
    'login.select_doctor': 'Select a doctor',
    'login.select_from_list': 'Select from list',
    'login.contact_admin': 'Please contact administrator to register as a doctor',
    'register.title': 'Create your account',
    'register.heading': 'Registration',
    'register.register_patient': 'Register as patient',
    'register.phone_placeholder': '+996 XXX XXX XXX',
    'register.name_placeholder': 'Enter your first name',
    'register.surname_placeholder': 'Enter your last name',
    'register.email_placeholder': 'example@mail.com',
    'register.password_placeholder': '••••••••',
    'register.name_validation': 'First name and last name must contain at least 2 characters',
    'register.phone_format': 'Format: +996 XXX XXX XXX',
    
    // Doctors
    'doctors.title': 'Our doctors',
    'doctors.subtitle': 'Find the best specialists',
    'doctors.search': 'Search by name...',
    'doctors.all_specialties': 'All specialties',
    'doctors.all_clinics': 'All clinics',
    'doctors.experience': 'Experience',
    'doctors.years': 'years',
    'doctors.book': 'Book',
    'doctors.found': 'Doctors found',
    'doctors.no_results': 'No doctors found for your search. Try changing the filters.',
    
    // Clinics
    'clinics.title': 'Our clinics',
    'clinics.subtitle': 'Partner medical institutions',
    'clinics.search': 'Search clinics...',
    'clinics.phone': 'Phone',
    'clinics.address': 'Address',
    'clinics.doctors': 'doctors',
    'clinics.view_doctors': 'Clinic doctors',
    
    // Dashboard
    'dashboard.upcoming': 'Upcoming appointments',
    'dashboard.history': 'Appointment history',
    'dashboard.no_appointments': 'You have no appointments yet',
    'dashboard.cancel': 'Cancel',
    'dashboard.completed': 'Completed',
    'dashboard.cancelled': 'Cancelled',
    
    // Doctor Profile
    'doctor_profile.not_found': 'Doctor not found',
    'doctor_profile.back_list': 'Back to list',
    'doctor_profile.login_required': 'Please login as a patient to book an appointment',
    'doctor_profile.select_datetime': 'Please select appointment date and time',
    'doctor_profile.booking_success': 'Appointment successfully created! You can view it in your personal account.',
    'doctor_profile.reviews': '48 reviews',
    'doctor_profile.experience': 'Experience',
    'doctor_profile.years': 'years',
    'doctor_profile.consultation_price': 'Consultation price',
    'doctor_profile.about_doctor': 'About doctor',
    'doctor_profile.experienced': 'experienced',
    'doctor_profile.with_experience': 'with',
    'doctor_profile.years_of': 'years of experience.',
    'doctor_profile.specializes': 'Specializes in diagnosis and treatment.',
    'doctor_profile.booking': 'Book appointment',
    'doctor_profile.select_date': 'Select date',
    'doctor_profile.available_time': 'Available time',
    'doctor_profile.book_now': 'Book now',
    'doctor_profile.agreement': 'By clicking the button, you agree to the terms of personal data processing',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('language') as Language | null;
      return saved && ['ru', 'ky', 'en'].includes(saved) ? saved : 'ru';
    } catch {
      return 'ru';
    }
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('language', lang);
    } catch {
      console.warn('Could not save language to localStorage');
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}