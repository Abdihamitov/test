import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Header } from '../components/Header';
import { DoctorCard } from '../components/DoctorCard';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search } from 'lucide-react';
import { doctors, clinics, specializations } from '../data/mockData';
import { useLanguage } from '../contexts/LanguageContext';

export default function Doctors() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const clinicParam = searchParams.get('clinic');
  const searchParam = searchParams.get('search') || '';
  const specializationParam = searchParams.get('specialization') || '';

  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [selectedSpecialization, setSelectedSpecialization] = useState(specializationParam || 'all');
  const [selectedClinic, setSelectedClinic] = useState(clinicParam || 'all');

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      !searchQuery ||
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSpecialization =
      selectedSpecialization === 'all' || doctor.specialization === selectedSpecialization;

    const matchesClinic = selectedClinic === 'all' || doctor.clinicId === selectedClinic;

    return matchesSearch && matchesSpecialization && matchesClinic;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">{t('doctors.title')}</h1>

        {/* Filters */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder={t('doctors.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
              <SelectTrigger>
                <SelectValue placeholder={t('doctors.all_specialties')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('doctors.all_specialties')}</SelectItem>
                {specializations.map((spec) => (
                  <SelectItem key={spec} value={spec}>
                    {spec}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedClinic} onValueChange={setSelectedClinic}>
              <SelectTrigger>
                <SelectValue placeholder={t('doctors.all_clinics')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('doctors.all_clinics')}</SelectItem>
                {clinics.map((clinic) => (
                  <SelectItem key={clinic.id} value={clinic.id}>
                    {clinic.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            {t('doctors.found')}: <span className="font-semibold">{filteredDoctors.length}</span>
          </p>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-600 text-lg">
              {t('doctors.no_results')}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}