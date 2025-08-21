// Centralized auth-related copy (sign-in, welcome panel, notices) with multi-locale support.
// Extend locales by adding new keys to the Locale union and providing translations below.

export type Locale = 'en' | 'fr';

export interface AuthWelcomeCopy {
  headingLines: string[]; // Each line rendered as large heading row
  paragraph: string; // Introductory descriptive paragraph
}

export interface SignInCopy {
  title: string;
  haveAccountQuestion: string;
  signUpLink: string;
  bodyIntro?: string;
  browsingNotice: string; // Notice shown inside the sign-in card
}

export interface AuthContentBundle {
  welcome: AuthWelcomeCopy;
  signIn: SignInCopy;
}

export const authContent: Record<Locale, AuthContentBundle> = {
  en: {
    welcome: {
      headingLines: ['Welcome to', 'ImmuniPortal'],
      paragraph:
        'ImmuniPortal is a fullstack web application designed to support vaccination centers in managing and monitoring vaccination operations efficiently. This platform enables real-time tracking of patients, vaccine doses, appointments, and personnel activities, while providing role-based access for medical staff, center managers, and system administrators.'
    },
    signIn: {
      title: 'Sign in',
      haveAccountQuestion: "Don't have an account?",
      signUpLink: 'Sign up',
      bodyIntro: 'Access your secure vaccination management workspace.',
      browsingNotice:
        'You are browsing ImmuniPortal. Click on the "Sign in" button to access the app.'
    }
  },
  fr: {
    welcome: {
      headingLines: ['Bienvenue sur', 'ImmuniPortal'],
      paragraph:
        'ImmuniPortal est une plateforme web full‑stack conçue pour aider les centres de vaccination à gérer et suivre efficacement leurs opérations. Elle permet le suivi en temps réel des patients, doses, rendez‑vous et activités du personnel, avec des accès basés sur les rôles pour le personnel médical, les responsables de centre et les administrateurs système.'
    },
    signIn: {
      title: 'Connexion',
      haveAccountQuestion: 'Pas de compte ?\u00A0',
      signUpLink: "S'inscrire",
      bodyIntro: 'Accédez à votre espace sécurisé de gestion vaccinale.',
      browsingNotice:
        'Vous consultez Application de Vaccination. Cliquez sur « Connexion » pour accéder à la plateforme.'
    }
  }
};

// Helper accessor with graceful fallback.
export function getAuthContent(locale: string | undefined): AuthContentBundle {
  if (locale && locale in authContent) {
    return authContent[locale as Locale];
  }
  return authContent.en;
}
