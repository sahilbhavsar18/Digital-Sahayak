import {
  Award,
  Briefcase,
  FileBadge,
  FileCheck2,
  GraduationCap,
  Home,
  Landmark,
  Users,
} from 'lucide-react';
import type { ServiceIconKey } from '../types';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = 'w-6 h-6' }: ServiceIconProps) {
  switch (icon) {
    case 'income':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'caste':
      return <FileBadge className={className} aria-hidden="true" />;
    case 'ncl':
      return <Award className={className} aria-hidden="true" />;
    case 'ews':
      return <Landmark className={className} aria-hidden="true" />;
    case 'ration':
      return <Users className={className} aria-hidden="true" />;
    case 'domicile':
      return <Home className={className} aria-hidden="true" />;
    case 'scholarship':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'jobs':
      return <Briefcase className={className} aria-hidden="true" />;
  }
}
