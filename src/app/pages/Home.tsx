import { useState } from 'react';
import { Link } from 'react-router';
import { Header } from '../components/Header';
import { DoctorCard } from '../components/DoctorCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search, Calendar, Users, Building2, Star, TrendingUp } from 'lucide-react';
import { doctors, specializations } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');

  // Получаем топ врачей по рейтингу
  const topDoctors = [...doctors].sort((a, b) => b.rating - a.rating).slice(0, 3);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (selectedSpecialization) params.append('specialization', selectedSpecialization);
    window.location.href = `/doctors?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('home.title')}
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              {t('home.subtitle')}
            </p>

            {/* Search Form */}
            <div className="bg-white rounded-lg p-6 shadow-xl">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder={t('home.search')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div className="w-full md:w-64">
                  <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('doctors.all_specialties')} />
                    </SelectTrigger>
                    <SelectContent>
                      {specializations.map((spec) => (
                        <SelectItem key={spec} value={spec}>
                          {spec}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleSearch}
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Search className="w-5 h-5 mr-2" />
                  {t('home.search')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t('home.how_it_works')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('home.step1_title')}</h3>
              <p className="text-gray-600">
                {t('home.step1_desc')}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('home.step2_title')}</h3>
              <p className="text-gray-600">
                {t('home.step2_desc')}
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{t('home.step3_title')}</h3>
              <p className="text-gray-600">
                {t('home.step3_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-sm">
                <Star className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-2xl font-bold mb-4">{t('login.patient')}</h3>
                <p className="text-gray-600 mb-6">
                  {t('home.step1_desc')}
                </p>
                <Button asChild>
                  <Link to="/doctors">{t('home.search')}</Link>
                </Button>
              </div>

              <div className="bg-white rounded-lg p-8 shadow-sm">
                <Users className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-2xl font-bold mb-4">{t('login.doctor')}</h3>
                <p className="text-gray-600 mb-6">
                  {t('home.step2_desc')}
                </p>
                <Button asChild variant="outline">
                  <Link to="/login">{t('login.login_doctor')}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Doctors Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <h2 className="text-3xl font-bold">{t('home.top_doctors')}</h2>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('home.best_specialists')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {topDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
          <div className="text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/doctors">{t('home.view_all_doctors')}</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">{doctors.length}+</div>
              <p className="text-blue-100">{t('home.qualified_doctors')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p className="text-blue-100">{t('home.online_booking')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <p className="text-blue-100">{t('home.satisfied_patients')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.8⭐</div>
              <p className="text-blue-100">{t('home.average_rating')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>{t('home.footer')}</p>
        </div>
      </footer>
    </div>
  );
}