import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Clinics from './pages/Clinics';
import DoctorProfile from './pages/DoctorProfile';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/doctors',
    Component: Doctors,
  },
  {
    path: '/doctors/:id',
    Component: DoctorProfile,
  },
  {
    path: '/clinics',
    Component: Clinics,
  },
  {
    path: '/patient/dashboard',
    Component: PatientDashboard,
  },
  {
    path: '/doctor/dashboard',
    Component: DoctorDashboard,
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);