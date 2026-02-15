import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { User } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useUser } from '../contexts/UserContext';

export default function Register() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { login } = useUser();
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Форматирование номера телефона
    if (name === 'phone') {
      let formattedValue = value.replace(/\D/g, '');
      
      // Добавляем +996 если начинается с 996
      if (formattedValue.startsWith('996')) {
        formattedValue = '+' + formattedValue;
      } else if (formattedValue.startsWith('0')) {
        // Заменяем 0 на +996
        formattedValue = '+996' + formattedValue.substring(1);
      } else if (!formattedValue.startsWith('+996') && formattedValue.length > 0) {
        // Добавляем +996 к любому другому вводу
        formattedValue = '+996' + formattedValue;
      }
      
      // Ограничиваем длину (+996 XXX XXX XXX = 13 символов)
      if (formattedValue.length > 13) {
        formattedValue = formattedValue.substring(0, 13);
      }
      
      setFormData((prev) => ({ ...prev, [name]: formattedValue }));
    } else if (name === 'name' || name === 'surname') {
      // Разрешаем только кириллицу, латиницу и дефисы для имен
      const nameRegex = /^[а-яА-ЯёЁa-zA-Z\-\s]*$/;
      if (nameRegex.test(value)) {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Проверка формата телефона
    const phoneRegex = /^\+996\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      alert(t('login.phone') + ': ' + t('register.phone_placeholder'));
      return;
    }
    
    // Проверка имен (минимум 2 символа)
    if (formData.name.length < 2 || formData.surname.length < 2) {
      alert(t('register.name_validation'));
      return;
    }
    
    // Создание уникального ID пациента и сохранение данных
    const newPatientId = 'patient_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    const newUser = {
      id: newPatientId,
      name: formData.name,
      surname: formData.surname,
      phone: formData.phone,
      email: formData.email,
      password: formData.password,
      userType: 'patient' as const,
    };
    
    // Сохранение пользователя в контекст
    login(newUser);
    
    // Перенаправление на личный кабинет
    navigate('/patient/dashboard');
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
          <p className="text-gray-600">{t('register.title')}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">{t('register.heading')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">{t('login.name')}</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder={t('register.name_placeholder')}
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="surname">{t('login.surname')}</Label>
                  <Input
                    id="surname"
                    name="surname"
                    type="text"
                    placeholder={t('register.surname_placeholder')}
                    value={formData.surname}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone">{t('login.phone')}</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder={t('register.phone_placeholder')}
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  {t('register.phone_format')}
                </p>
              </div>

              <div>
                <Label htmlFor="email">{t('login.email')}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={t('register.email_placeholder')}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label htmlFor="password">{t('login.password')}</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder={t('register.password_placeholder')}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </div>

              <Button type="submit" className="w-full">
                <User className="w-4 h-4 mr-2" />
                {t('register.register_patient')}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                {t('login.have_account')}{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-blue-600 hover:underline"
                >
                  {t('login.back_to_login')}
                </button>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate('/')}
              >
                {t('login.back_home')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}