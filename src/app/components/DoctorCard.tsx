import { Link } from 'react-router';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Star, MapPin, Calendar } from 'lucide-react';
import { Doctor, clinics } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const { t } = useLanguage();
  const clinic = clinics.find((c) => c.id === doctor.clinicId);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        <ImageWithFallback
          src={`https://source.unsplash.com/400x300/?${doctor.photo}`}
          alt={doctor.name}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1">{doctor.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{doctor.specialization}</p>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{doctor.rating}</span>
            </div>
            <span>{t('doctors.experience')}: {doctor.experience} {t('doctors.years')}</span>
          </div>

          {clinic && (
            <div className="flex items-start gap-1 text-sm text-gray-600 mb-3">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{clinic.name}</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-blue-600">
              {doctor.price} ₽
            </span>
            <span className="text-sm text-gray-500">{t('doctors.book')}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link to={`/doctors/${doctor.id}`}>
            <Calendar className="w-4 h-4 mr-2" />
            {t('doctors.book')}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
