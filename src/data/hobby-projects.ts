import type { Locale } from './translations';
import type { ImageMetadata } from 'astro';
import familyIcon from '../assets/hobby/familyapp.svg';
import familyShopping from '../assets/hobby/familyapp-compras.png';
import familyTasks from '../assets/hobby/familyapp-tareas.png';
import familyCalendar from '../assets/hobby/familyapp-calendario.png';
import familyFinance from '../assets/hobby/familyapp-finanzas.png';

export type ProjectScreenshot = {
  image: ImageMetadata;
  caption: string;
  alt: string;
};

const familyScreenshots: Record<Locale, ProjectScreenshot[]> = {
  es: [
    {
      image: familyShopping,
      caption: 'Compras compartidas',
      alt: 'Lista de compras de FamilyApp con productos agrupados por categoría y progreso de compra.',
    },
    {
      image: familyTasks,
      caption: 'Tareas de la familia',
      alt: 'Tareas de FamilyApp asignadas a Ana y Diego, con fechas de vencimiento y filtros por familiar.',
    },
    {
      image: familyCalendar,
      caption: 'Calendario familiar',
      alt: 'Calendario de FamilyApp con actividades de ejemplo y agenda de la familia.',
    },
    {
      image: familyFinance,
      caption: 'Finanzas del hogar',
      alt: 'Finanzas de FamilyApp con balance familiar, gastos del mes y cuentas de ejemplo del hogar y ahorro.',
    },
  ],
  en: [
    {
      image: familyShopping,
      caption: 'Shared shopping lists',
      alt: 'FamilyApp shopping list in Spanish, with products grouped by category and shopping progress.',
    },
    {
      image: familyTasks,
      caption: 'Family tasks',
      alt: 'FamilyApp tasks in Spanish, assigned to Ana and Diego, with due dates and member filters.',
    },
    {
      image: familyCalendar,
      caption: 'Family calendar',
      alt: 'FamilyApp calendar in Spanish, with sample events and the family agenda.',
    },
    {
      image: familyFinance,
      caption: 'Household finances',
      alt: 'FamilyApp finances in Spanish, with family balance, monthly spending, and sample household and savings accounts.',
    },
  ],
};

type HobbyProject = {
  id: string;
  name: string;
  icon: ImageMetadata;
  category: string;
  description: string;
  features: string[];
  tags: string[];
  repository: string;
  screenshots: ProjectScreenshot[];
};

// Project details come from the public repository READMEs.
export const hobbyProjects: Record<Locale, HobbyProject[]> = {
  es: [
    {
      id: 'family-app',
      name: 'FamilyApp',
      icon: familyIcon,
      screenshots: familyScreenshots['es'],
      category: 'Android · Organización familiar',
      description:
        'Una app para compartir la organización del hogar. Reúne compras, tareas, calendario y gastos, con un servidor propio y una experiencia pensada para seguir funcionando sin conexión.',
      features: [
        'Listas de compras y tareas compartidas entre familiares.',
        'Calendario con suscripción desde otras apps y registro de gastos del hogar.',
        'Cambios guardados en el teléfono y sincronizados al recuperar la conexión.',
      ],
      tags: ['Jetpack Compose', 'Room', 'FastAPI', 'SQLite', 'Docker'],
      repository: 'https://github.com/nbazaes/family-app',
    },
  ],
  en: [
    {
      id: 'family-app',
      name: 'FamilyApp',
      icon: familyIcon,
      screenshots: familyScreenshots['en'],
      category: 'Android · Family organization',
      description:
        'An app for keeping a household organized together. Shopping lists, tasks, a calendar, and expenses share a self-hosted backend, with an experience designed to keep working offline.',
      features: [
        'Shopping lists and tasks shared between family members.',
        'A calendar you can subscribe to from other apps and household expense tracking.',
        'Changes saved on the phone and synced when connectivity returns.',
      ],
      tags: ['Jetpack Compose', 'Room', 'FastAPI', 'SQLite', 'Docker'],
      repository: 'https://github.com/nbazaes/family-app',
    },
  ],
};
