import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, Clock, MapPin, User } from 'lucide-react';
import { Appointment } from '../data/mockData';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Calendar as CalendarComponent } from './ui/calendar';
import { useAppointmentsContext } from '../contexts/AppointmentsContext';
import { toast } from 'sonner';

interface AppointmentCardProps {
  appointment: Appointment;
  userType: 'patient' | 'doctor';
}

export function AppointmentCard({ appointment, userType }: AppointmentCardProps) {
  const { updateAppointment } = useAppointmentsContext();
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [showRescheduleDialog, setShowRescheduleDialog] = useState(false);
  const [newDate, setNewDate] = useState<Date | undefined>(new Date(appointment.date));

  const statusColors = {
    scheduled: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  const statusLabels = {
    scheduled: 'Запланирована',
    completed: 'Завершена',
    cancelled: 'Отменена',
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleCancel = () => {
    updateAppointment(appointment.id, { status: 'cancelled' });
    setShowCancelDialog(false);
    toast.success('Запись отменена');
  };

  const handleReschedule = () => {
    if (!newDate) {
      toast.error('Выберите новую дату');
      return;
    }

    const dateString = newDate.toISOString().split('T')[0];
    updateAppointment(appointment.id, { date: dateString });
    setShowRescheduleDialog(false);
    toast.success('Запись перенесена на ' + formatDate(dateString));
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg mb-1">
              {userType === 'patient' ? appointment.doctorName : appointment.patientName}
            </h3>
            <p className="text-sm text-gray-600">{appointment.specialization}</p>
          </div>
          <Badge className={statusColors[appointment.status]}>
            {statusLabels[appointment.status]}
          </Badge>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(appointment.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{appointment.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{appointment.clinicName}</span>
          </div>
          {userType === 'doctor' && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Пациент: {appointment.patientName}</span>
            </div>
          )}
        </div>

        {appointment.status === 'scheduled' && (
          <>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => setShowRescheduleDialog(true)}
              >
                Перенести
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={() => setShowCancelDialog(true)}
              >
                Отменить
              </Button>
            </div>

            {/* Cancel Dialog */}
            <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Отменить запись?</DialogTitle>
                  <DialogDescription>
                    Вы уверены, что хотите отменить запись к врачу на {formatDate(appointment.date)} в {appointment.time}?
                  </DialogDescription>
                </DialogHeader>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowCancelDialog(false)}
                    className="flex-1"
                  >
                    Отмена
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={handleCancel}
                    className="flex-1"
                  >
                    Отменить запись
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Reschedule Dialog */}
            <Dialog open={showRescheduleDialog} onOpenChange={setShowRescheduleDialog}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Перенести запись</DialogTitle>
                  <DialogDescription>
                    Выберите новую дату для приема
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <CalendarComponent
                    mode="single"
                    selected={newDate}
                    onSelect={setNewDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowRescheduleDialog(false)}
                      className="flex-1"
                    >
                      Отмена
                    </Button>
                    <Button 
                      onClick={handleReschedule}
                      className="flex-1"
                    >
                      Перенести
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </>
        )}
      </CardContent>
    </Card>
  );
}
