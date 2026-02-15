import { RouterProvider } from 'react-router';
import { router } from './routes';
import { Toaster } from './components/ui/sonner';
import { LanguageProvider } from './contexts/LanguageContext';
import { UserProvider } from './contexts/UserContext';
import { AppointmentsProvider } from './contexts/AppointmentsContext';

export default function App() {
  return (
    <UserProvider>
      <AppointmentsProvider>
        <LanguageProvider>
          <RouterProvider router={router} />
          <Toaster />
        </LanguageProvider>
      </AppointmentsProvider>
    </UserProvider>
  );
}