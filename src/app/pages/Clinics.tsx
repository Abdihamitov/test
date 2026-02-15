import { Header } from '../components/Header';
import { ClinicCard } from '../components/ClinicCard';
import { clinics } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';

export default function Clinics() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">{t('clinics.title')}</h1>
        <p className="text-gray-600 mb-8">{t('clinics.subtitle')}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clinics.map((clinic) => (
            <ClinicCard key={clinic.id} clinic={clinic} />
          ))}
        </div>
      </div>
    </div>
  );
}
