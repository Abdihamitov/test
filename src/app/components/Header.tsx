import { Link } from 'react-router';
import { Button } from './ui/button';
import { Calendar, User, LogOut, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface HeaderProps {
  userType?: 'patient' | 'doctor' | null;
}

export function Header({ userType }: HeaderProps) {
  const { t } = useLanguage();
  
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              DM
            </div>
            <span className="text-xl font-bold text-gray-900">Digital Med</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/doctors" className="text-gray-600 hover:text-gray-900">
              {t('header.doctors')}
            </Link>
            <Link to="/clinics" className="text-gray-600 hover:text-gray-900">
              {t('header.clinics')}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            
            {userType ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <User className="w-4 h-4 mr-2" />
                    {t('header.cabinet')}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link
                      to={
                        userType === 'patient'
                          ? '/patient/dashboard'
                          : '/doctor/dashboard'
                      }
                      className="cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      {t('header.appointments')}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/login" className="cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      {t('header.logout')}
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild>
                <Link to="/login">{t('header.login')}</Link>
              </Button>
            )}

            {/* Mobile menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild className="md:hidden">
                <Button variant="outline" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/doctors" className="cursor-pointer">
                    {t('header.doctors')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/clinics" className="cursor-pointer">
                    {t('header.clinics')}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}