import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { AppointmentCard } from '../components/AppointmentCard';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { User, Calendar, Users, Clock, Edit2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { doctors } from '../data/mockData';
import { useUser } from '../contexts/UserContext';
import { useAppointmentsContext } from '../contexts/AppointmentsContext';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from 'sonner';

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState('today');
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { currentUser, logout, setCurrentUser } = useUser();
  const { appointments } = useAppointmentsContext();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [editData, setEditData] = useState({
    name: currentUser?.name || '',
    surname: currentUser?.surname || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
  });

  // Если пользователь не авторизован, перенаправляем на логин
  if (!currentUser || currentUser.userType !== 'doctor') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header userType={null} />
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-lg text-gray-600 mb-4">{t('login.heading')}</p>
          <Button onClick={() => navigate('/login')}>{t('login.heading')}</Button>
        </div>
      </div>
    );
  }
  
  // Assume logged in as doctor with current user id
  const currentDoctor = doctors.find((d) => d.id === currentUser.id);

  const todayAppointments = appointments.filter(
    (apt) => apt.doctorId === currentUser.id && apt.status === 'scheduled' && apt.date === '2026-02-20'
  );

  const upcomingAppointments = appointments.filter(
    (apt) => apt.doctorId === currentUser.id && apt.status === 'scheduled'
  );

  const completedAppointments = appointments.filter(
    (apt) => apt.doctorId === currentUser.id && apt.status === 'completed'
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEditSave = () => {
    if (editData.name.length < 2 || editData.surname.length < 2) {
      toast.error(t('register.name_validation'));
      return;
    }

    if (!editData.email.includes('@')) {
      toast.error('Email не валидный');
      return;
    }

    setCurrentUser({
      ...currentUser,
      name: editData.name,
      surname: editData.surname,
      phone: editData.phone,
      email: editData.email,
    });

    toast.success('Профиль обновлён');
    setIsEditDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType="doctor" />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Личный кабинет врача</h1>
          <p className="text-gray-600">Управление расписанием и записями пациентов</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <User className="w-12 h-12 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-semibold mb-1">{currentUser.name} {currentUser.surname}</h2>
                  <Badge className="mb-3">{currentDoctor?.specialization || 'Врач'}</Badge>
                  <p className="text-sm text-gray-600">
                    Стаж: {currentDoctor?.experience || '—'} лет
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Телефон:</span>
                    <span className="font-medium">{currentUser.phone}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{currentUser.email}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Рейтинг:</span>
                    <span className="font-medium">{currentDoctor?.rating || '—'} ⭐</span>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => setIsEditDialogOpen(true)}
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Изменить данные
                </Button>

                <Button 
                  variant="outline" 
                  className="w-full mt-2 text-red-600 hover:text-red-700"
                  onClick={handleLogout}
                >
                  {t('header.logout')}
                </Button>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="mt-6 space-y-4">
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{todayAppointments.length}</p>
                    <p className="text-sm text-gray-600">На сегодня</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{upcomingAppointments.length}</p>
                    <p className="text-sm text-gray-600">Всего записей</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{completedAppointments.length}</p>
                    <p className="text-sm text-gray-600">Приняли пациентов</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="today">Сегодня</TabsTrigger>
                <TabsTrigger value="upcoming">Предстоящие</TabsTrigger>
                <TabsTrigger value="completed">Завершенные</TabsTrigger>
              </TabsList>

              <TabsContent value="today">
                {todayAppointments.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600 text-lg">На сегодня записей нет</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {todayAppointments.map((appointment) => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        userType="doctor"
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="upcoming">
                {upcomingAppointments.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600 text-lg">Предстоящих записей нет</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        userType="doctor"
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="completed">
                {completedAppointments.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600 text-lg">История приемов пуста</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {completedAppointments.map((appointment) => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        userType="doctor"
                      />
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Изменить данные профиля</DialogTitle>
              <DialogDescription>
                Обновите вашу личную информацию
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">{t('login.name')}</Label>
                <Input
                  id="edit-name"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-surname">{t('login.surname')}</Label>
                <Input
                  id="edit-surname"
                  value={editData.surname}
                  onChange={(e) => setEditData({ ...editData, surname: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-phone">{t('login.phone')}</Label>
                <Input
                  id="edit-phone"
                  value={editData.phone}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-email">{t('login.email')}</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditDialogOpen(false)}
                  className="flex-1"
                >
                  Отмена
                </Button>
                <Button 
                  onClick={handleEditSave}
                  className="flex-1"
                >
                  Сохранить
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
