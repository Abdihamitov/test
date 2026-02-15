import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { User, Stethoscope } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';
import { doctors } from '../data/mockData';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { login } = useUser();
  const [activeTab, setActiveTab] = useState('patient');

  // Patient login state
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPassword, setPatientPassword] = useState('');

  // Doctor login state
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [doctorPassword, setDoctorPassword] = useState('');

  const handlePatientLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!patientEmail || !patientPassword) {
      toast.error(t('login.fill_all_fields'));
      return;
    }

    // Mock patient login - в реальном приложении проверили бы данные на сервере
    const newUser = {
      id: 'patient_' + Date.now(),
      name: 'Иван',
      surname: 'Петров',
      email: patientEmail,
      phone: '+996 700 123 456',
      password: patientPassword,
      userType: 'patient' as const,
    };

    login(newUser);
    toast.success(t('login.login_success'));
    navigate('/patient/dashboard');
  };

  const handleDoctorLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDoctorId || !doctorPassword) {
      toast.error(t('login.select_doctor_password'));
      return;
    }

    const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);
    if (!selectedDoctor) {
      toast.error(t('login.doctor_not_found'));
      return;
    }

    // Mock doctor login
    const doctorUser = {
      id: selectedDoctor.id,
      name: selectedDoctor.name.split(' ')[0],
      surname: selectedDoctor.name.split(' ').slice(1).join(' '),
      email: selectedDoctor.name.toLowerCase().replace(/\s+/g, '.') + '@clinic.ru',
      phone: '+996 700 111 222',
      password: doctorPassword,
      userType: 'doctor' as const,
    };

    login(doctorUser);
    toast.success(t('login.login_success'));
    navigate('/doctor/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-2xl">
              DM
            </div>
            <span className="text-2xl font-bold text-gray-900">Digital Med</span>
          </div>
          <p className="text-gray-600">{t('login.title')}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">{t('login.heading')}</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="patient" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {t('login.patient')}
                </TabsTrigger>
                <TabsTrigger value="doctor" className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4" />
                  {t('login.doctor')}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="patient">
                <form onSubmit={handlePatientLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="patient-email">{t('login.email')}</Label>
                    <Input
                      id="patient-email"
                      type="email"
                      placeholder={t('register.email_placeholder')}
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="patient-password">{t('login.password')}</Label>
                    <Input
                      id="patient-password"
                      type="password"
                      placeholder={t('register.password_placeholder')}
                      value={patientPassword}
                      onChange={(e) => setPatientPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    {t('login.login_patient')}
                  </Button>
                </form>

                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    {t('login.no_account')}{' '}
                    <button
                      onClick={() => navigate('/register')}
                      className="text-blue-600 hover:underline"
                    >
                      {t('login.register')}
                    </button>
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="doctor">
                <form onSubmit={handleDoctorLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="doctor-select">{t('login.select_doctor')}</Label>
                    <Select value={selectedDoctorId} onValueChange={setSelectedDoctorId}>
                      <SelectTrigger id="doctor-select">
                        <SelectValue placeholder={t('login.select_from_list')} />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((doctor) => (
                          <SelectItem key={doctor.id} value={doctor.id}>
                            {doctor.name} ({doctor.specialization})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="doctor-password">{t('login.password')}</Label>
                    <Input
                      id="doctor-password"
                      type="password"
                      placeholder={t('register.password_placeholder')}
                      value={doctorPassword}
                      onChange={(e) => setDoctorPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    {t('login.login_doctor')}
                  </Button>
                </form>

                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600 text-xs">
                    {t('login.contact_admin')}
                  </p>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 pt-6 border-t">
              <Button variant="outline" className="w-full" onClick={() => navigate('/')}>
                {t('login.back_home')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}