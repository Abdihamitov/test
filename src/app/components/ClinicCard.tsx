import { Link } from 'react-router';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { MapPin, Phone, Star } from 'lucide-react';
import { Clinic } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../contexts/LanguageContext';

interface ClinicCardProps {
  clinic: Clinic;
}

export function ClinicCard({ clinic }: ClinicCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        <ImageWithFallback
          src={`https://source.unsplash.com/600x400/?${clinic.photo}`}
          alt={clinic.name}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-lg">{clinic.name}</h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{clinic.rating}</span>
            </div>
          </div>

          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{clinic.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span>{clinic.phone}</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="outline" className="w-full">
          <Link to={`/doctors?clinic=${clinic.id}`}>{t('clinics.view_doctors')}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
