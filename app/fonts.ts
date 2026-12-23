import localFont from 'next/font/local';

// Bundle font files so production builds never depend on Google Fonts responses.
export const montserrat = localFont({
  src: './fonts/montserrat-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-montserrat',
  display: 'swap',
});

export const raleway = localFont({
  src: './fonts/raleway-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-raleway',
  display: 'swap',
});

export const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  style: 'normal',
  variable: '--font-jetbrains-mono',
  display: 'swap',
});
