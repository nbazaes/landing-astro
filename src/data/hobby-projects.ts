import type { Locale } from './translations';
import type { ImageMetadata } from 'astro';
import cookingIcon from '../assets/hobby/asistente-cocina.png';
import familyIcon from '../assets/hobby/familyapp.svg';
import familyShopping from '../assets/hobby/familyapp-compras.png';
import familyTasks from '../assets/hobby/familyapp-tareas.png';
import familyCalendar from '../assets/hobby/familyapp-calendario.png';
import familyFinance from '../assets/hobby/familyapp-finanzas.png';
import cookingPantry from '../assets/hobby/cocina-despensa.png';
import cookingRecipes from '../assets/hobby/cocina-recetas.png';
import cookingDetail from '../assets/hobby/cocina-detalle.png';
import cookingChat from '../assets/hobby/cocina-chatbot.png';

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

const cookingScreenshots: Record<Locale, ProjectScreenshot[]> = {
  es: [
    {
      image: cookingPantry,
      caption: 'Tu despensa',
      alt: 'Asistente de cocina con ingredientes seleccionados en la despensa para buscar recetas.',
    },
    {
      image: cookingRecipes,
      caption: 'Recetario personal',
      alt: 'Recetario del Asistente de cocina con tarta de manzana, tortilla de patatas y otras recetas de ejemplo.',
    },
    {
      image: cookingDetail,
      caption: 'Ingredientes y porciones',
      alt: 'Detalle de una tortilla de patatas con tiempos, selector de comensales e ingredientes.',
    },
    {
      image: cookingChat,
      caption: 'Chatbot culinario',
      alt: 'Chatbot Chef IA con su mensaje de bienvenida y una consulta sobre huevos y patatas preparada, sin enviar.',
    },
  ],
  en: [
    {
      image: cookingPantry,
      caption: 'Your pantry',
      alt: 'Cooking Assistant in Spanish, with pantry ingredients selected to find recipes.',
    },
    {
      image: cookingRecipes,
      caption: 'Personal recipe collection',
      alt: 'Cooking Assistant recipe collection in Spanish, with apple tart, Spanish omelette, and other sample recipes.',
    },
    {
      image: cookingDetail,
      caption: 'Ingredients and servings',
      alt: 'Spanish omelette recipe in Spanish, showing cooking times, serving controls, and ingredients.',
    },
    {
      image: cookingChat,
      caption: 'Cooking chatbot',
      alt: 'Chef AI chatbot in Spanish, showing its welcome message and an unsent draft asking what to cook with eggs and potatoes.',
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
    {
      id: 'asistente-cocina',
      name: 'Asistente de cocina IA',
      icon: cookingIcon,
      screenshots: cookingScreenshots['es'],
      category: 'App móvil · Recetas e inteligencia artificial',
      description:
        'Un asistente personal para decidir qué cocinar con lo que hay en casa. Combina una despensa virtual, un recetario local y un chat con IA que busca e importa recetas de la web.',
      features: [
        'Recetas según los ingredientes disponibles en la despensa.',
        'Importación desde enlaces y ajuste de ingredientes por comensales.',
        'Recetario local sin conexión y chat compatible con varios proveedores de IA.',
      ],
      tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Zustand'],
      repository: 'https://github.com/nbazaes/asistente-cocina',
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
    {
      id: 'asistente-cocina',
      name: 'AI Cooking Assistant',
      icon: cookingIcon,
      screenshots: cookingScreenshots['en'],
      category: 'Mobile app · Recipes and artificial intelligence',
      description:
        'A personal assistant for deciding what to cook with what you have at home. It combines a virtual pantry, a local recipe collection, and an AI chat that finds and imports recipes from the web.',
      features: [
        'Recipe suggestions based on the ingredients in your pantry.',
        'Import recipes from links and adjust ingredient quantities by servings.',
        'An offline recipe collection and chat supporting multiple AI providers.',
      ],
      tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Zustand'],
      repository: 'https://github.com/nbazaes/asistente-cocina',
    },
  ],
};
