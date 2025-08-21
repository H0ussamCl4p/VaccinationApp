// Centralized copy for sign-in related UI (titles, labels, helper texts)
// Extendable for multi-locale in future by switching values to { EN: '', FR: '' }
export interface SignInCopy {
  title: string;
  haveAccountQuestion: string;
  signUpLink: string;
  bodyIntro: string; // short paragraph or tagline under title (optional usage)
  emailLabel: string;
  emailError: string;
  passwordLabel: string;
  passwordErrorShort: string;
  passwordErrorRequired: string;
  rememberMe: string;
  forgotPassword: string;
  submit: string;
  footerCopyright: string;
}

export const signInCopy: SignInCopy = {
  title: 'Sign in',
  haveAccountQuestion: "Don't have an account?",
  signUpLink: 'Sign up',
  bodyIntro: 'Access your secure vaccination management workspace.',
  emailLabel: 'Email address',
  emailError: 'You must enter a valid email',
  passwordLabel: 'Password',
  passwordErrorShort: 'Password is too short - must be at least 8 chars.',
  passwordErrorRequired: 'Please enter your password.',
  rememberMe: 'Remember me',
  forgotPassword: 'Forgot password?',
  submit: 'Sign in',
  footerCopyright: `© ${new Date().getFullYear()} ImmuniPortal – All rights reserved`,
};
