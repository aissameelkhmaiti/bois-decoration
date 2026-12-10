
import { Service } from '../types/service';

export const services: Service[] = [
  {
    id: 'interior-decoration',
    title: 'Décoration Intérieure',
    description: 'Créations sur mesure pour embellir votre intérieur',
    icon: 'Home',
    image: '/images/services/interior.jpg',
    fullDescription:
      'Nous créons des espaces intérieurs élégants et personnalisés grâce à des solutions de décoration et de menuiserie sur mesure.',
    features: [
      'Conseil en décoration',
      'Aménagement intérieur',
      'Mobilier sur mesure',
      'Finitions personnalisées'
    ]
  },
  {
    id: 'exterior-layout',
    title: 'Aménagement Extérieur',
    description: 'Terrasses, pergolas et aménagements extérieurs',
    icon: 'Trees',
    image: '/images/services/exterior.jpg',
    fullDescription:
      'Nous réalisons des aménagements extérieurs adaptés à votre espace pour créer des environnements fonctionnels et esthétiques.',
    features: [
      'Aménagement de terrasses',
      'Installation de pergolas',
      'Structures en bois',
      'Aménagement extérieur sur mesure'
    ]
  },
  {
    id: 'stairs-wardrobes',
    title: 'Escaliers & Placards',
    description: 'Conception et installation sur mesure',
    icon: 'Layers',
    image: '/images/services/stairs.jpg',
    fullDescription:
      'Nous concevons et installons des escaliers et placards personnalisés en optimisant chaque espace.',
    features: [
      'Escaliers sur mesure',
      'Placards intégrés',
      'Dressings personnalisés',
      'Installation et finition'
    ]
  },
  {
    id: 'wood-renovation',
    title: 'Rénovation Bois',
    description: 'Restauration et rénovation de meubles et structures',
    icon: 'Hammer',
    image: '/images/services/renovation.jpg',
    fullDescription:
      'Nous redonnons vie à vos meubles et structures en bois grâce à des travaux de restauration et de rénovation.',
    features: [
      'Restauration de meubles',
      'Réparation du bois',
      'Ponçage et finition',
      'Rénovation de structures'
    ]
  }
];
