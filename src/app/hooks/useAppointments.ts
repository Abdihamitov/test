import { useState, useCallback } from 'react';
import { Appointment } from '../data/mockData';

const APPOINTMENTS_STORAGE_KEY = 'appointments';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    try {
      const saved = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const addAppointment = useCallback((appointment: Appointment) => {
    setAppointments((prev) => {
      const updated = [...prev, appointment];
      try {
        localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        console.warn('Could not save appointments to localStorage');
      }
      return updated;
    });
  }, []);

  const updateAppointment = useCallback((id: string, updates: Partial<Appointment>) => {
    setAppointments((prev) => {
      const updated = prev.map((apt) => (apt.id === id ? { ...apt, ...updates } : apt));
      try {
        localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        console.warn('Could not save appointments to localStorage');
      }
      return updated;
    });
  }, []);

  const deleteAppointment = useCallback((id: string) => {
    setAppointments((prev) => {
      const updated = prev.filter((apt) => apt.id !== id);
      try {
        localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        console.warn('Could not save appointments to localStorage');
      }
      return updated;
    });
  }, []);

  return { appointments, addAppointment, updateAppointment, deleteAppointment };
}
