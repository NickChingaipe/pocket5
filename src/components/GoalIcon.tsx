import React from 'react';
import {
  Briefcase,
  Car,
  GraduationCap,
  Heart,
  Home,
  Plane,
  ShieldCheck,
  Smartphone,
  Sofa,
  Target,
} from 'lucide-react';
import { GoalIconKey } from '../types/pocket5';

export const GOAL_ICON_OPTIONS: {
  key: GoalIconKey;
  label: string;
  suggestedTitle: string;
}[] = [
  { key: 'shield', label: 'Emergency', suggestedTitle: 'Emergency Fund' },
  { key: 'graduation', label: 'Education', suggestedTitle: 'School Fees' },
  { key: 'sofa', label: 'Home Item', suggestedTitle: 'New Sofa' },
  { key: 'briefcase', label: 'Business', suggestedTitle: 'Business Equipment' },
  { key: 'smartphone', label: 'Phone', suggestedTitle: 'New Phone' },
  { key: 'car', label: 'Vehicle', suggestedTitle: 'Car' },
  { key: 'home', label: 'Building', suggestedTitle: 'House Construction' },
  { key: 'heart', label: 'Family', suggestedTitle: 'Wedding & Family' },
  { key: 'plane', label: 'Travel', suggestedTitle: 'Holiday' },
  { key: 'target', label: 'Custom', suggestedTitle: 'Personal Goal' },
];

interface GoalIconProps {
  iconKey: GoalIconKey;
  className?: string;
}

export const GoalIcon: React.FC<GoalIconProps> = ({
  iconKey,
  className = 'w-5 h-5',
}) => {
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'graduation':
      return <GraduationCap className={className} />;
    case 'sofa':
      return <Sofa className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'plane':
      return <Plane className={className} />;
    default:
      return <Target className={className} />;
  }
};
