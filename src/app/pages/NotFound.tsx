import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Header } from '../components/Header';
import { AlertCircle, Home } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center bg-white rounded-lg shadow-lg p-8">
          <AlertCircle className="w-20 h-20 text-red-500 mx-auto mb-6" />
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-2">Страница не найдена</p>
          <p className="text-gray-500 mb-8">К сожалению, страница, которую вы ищете, не существует или была удалена.</p>
          <Button asChild size="lg" className="w-full">
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              {t('login.back_home')}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
