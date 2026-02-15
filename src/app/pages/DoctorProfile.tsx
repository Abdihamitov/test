import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Calendar } from '../components/ui/calendar';
import { Star, MapPin, Briefcase, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { doctors, clinics } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';
import { useUser } from '../contexts/UserContext';
import { useAppointmentsContext } from '../contexts/AppointmentsContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function DoctorProfile() {
  const { t } = useLanguage();
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const { addAppointment } = useAppointmentsContext();
  const doctor = doctors.find((d) => d.id === id);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">{t('doctor_profile.not_found')}</h2>
            <Button onClick={() => navigate('/doctors')}>{t('doctor_profile.back_list')}</Button>
          </div>
        </div>
      </div>
    );
  }

  const clinic = clinics.find((c) => c.id === doctor.clinicId);

  const handleBooking = () => {
    // Проверка авторизации
    if (!currentUser || currentUser.userType !== 'patient') {
      toast.error(t('doctor_profile.login_required'));
      navigate('/login');
      return;
    }

    if (!selectedDate || !selectedTime) {
      toast.error(t('doctor_profile.select_datetime'));
      return;
    }

    // Создание новой записи
    const newAppointment = {
      id: 'apt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      doctorId: doctor!.id,
      doctorName: doctor!.name,
      patientId: currentUser.id,
      patientName: `${currentUser.name} ${currentUser.surname}`,
      clinicName: clinics.find((c) => c.id === doctor!.clinicId)?.name || 'Клиника',
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime,
      status: 'scheduled' as const,
      specialization: doctor!.specialization,
    };

    // Добавление записи в контекст
    addAppointment(newAppointment);

    toast.success(t('doctor_profile.booking_success'));
    setTimeout(() => {
      navigate('/patient/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType="patient" />

      <div className="container mx-auto px-4 py-8">
        <Button variant="outline" onClick={() => navigate('/doctors')} className="mb-6">
          ← {t('doctor_profile.back_list')}
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Doctor Info */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <ImageWithFallback
                    src={`https://source.unsplash.com/400x400/?${doctor.photo}`}
                    alt={doctor.name}
                    className="w-full md:w-48 h-48 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">{doctor.name}</h1>
                    <p className="text-xl text-blue-600 mb-4">{doctor.specialization}</p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{doctor.rating}</span>
                        <span className="text-sm">({t('doctor_profile.reviews')})</span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-600">
                        <Briefcase className="w-5 h-5" />
                        <span>{t('doctor_profile.experience')}: {doctor.experience} {t('doctor_profile.years')}</span>
                      </div>

                      {clinic && (
                        <div className="flex items-start gap-2 text-gray-600">
                          <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-medium">{clinic.name}</p>
                            <p className="text-sm">{clinic.address}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">{t('doctor_profile.consultation_price')}</p>
                      <p className="text-2xl font-bold text-blue-600">{doctor.price} ₽</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h2 className="text-xl font-semibold mb-4">{t('doctor_profile.about_doctor')}</h2>
                  <p className="text-gray-600 leading-relaxed">
                    {doctor.name} — {t('doctor_profile.experienced')} {doctor.specialization.toLowerCase()} {t('doctor_profile.with_experience')} {doctor.experience}-{t('doctor_profile.years_of')} 
                    {t('doctor_profile.specializes')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Section */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  {t('doctor_profile.booking')}
                </h2>

                <div className="mb-6">
                  <p className="text-sm font-medium text-gray-700 mb-3">{t('doctor_profile.select_date')}</p>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                </div>

                {selectedDate && (
                  <div className="mb-6">
                    <p className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {t('doctor_profile.available_time')}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {doctor.availableSlots.map((slot) => (
                        <Button
                          key={slot}
                          variant={selectedTime === slot ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedTime(slot)}
                          className="w-full"
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleBooking}
                  className="w-full"
                  size="lg"
                  disabled={!selectedDate || !selectedTime}
                >
                  {t('doctor_profile.book_now')}
                </Button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  {t('doctor_profile.agreement')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
