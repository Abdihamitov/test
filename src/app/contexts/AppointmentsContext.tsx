import { createContext, useContext, ReactNode, useState, useCallback } from 'react';
import { Appointment } from '../data/mockData';

interface AppointmentsContextType {
  appointments: Appointment[];
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;
}

const AppointmentsContext = createContext<AppointmentsContextType | undefined>(undefined);

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem('appointments');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveToLocalStorage = useCallback((data: Appointment[]) => {
    try {
      localStorage.setItem('appointments', JSON.stringify(data));
    } catch {
      console.warn('Could not save appointments to localStorage');
    }
  }, []);

  const addAppointment = useCallback((appointment: Appointment) => {
    setAppointments((prev) => {
      const updated = [...prev, appointment];
      saveToLocalStorage(updated);
      return updated;
    });
  }, [saveToLocalStorage]);

  const updateAppointment = useCallback((id: string, updates: Partial<Appointment>) => {
    setAppointments((prev) => {
      const updated = prev.map((apt) => (apt.id === id ? { ...apt, ...updates } : apt));
      saveToLocalStorage(updated);
      return updated;
    });
  }, [saveToLocalStorage]);

  const deleteAppointment = useCallback((id: string) => {
    setAppointments((prev) => {
      const updated = prev.filter((apt) => apt.id !== id);
      saveToLocalStorage(updated);
      return updated;
    });
  }, [saveToLocalStorage]);

  return (
    <AppointmentsContext.Provider value={{ appointments, addAppointment, updateAppointment, deleteAppointment }}>
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointmentsContext() {
  const context = useContext(AppointmentsContext);
  if (context === undefined) {
    throw new Error('useAppointmentsContext must be used within AppointmentsProvider');
  }
  return context;
}
