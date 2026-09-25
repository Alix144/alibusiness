import localFont from 'next/font/local';
import { Tajawal } from 'next/font/google';

// English: Sansation
export const fontLatin = localFont({
  src: [
    {
      path: '../node_modules/@fontsource/sansation/files/sansation-latin-300-normal.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/sansation/files/sansation-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/sansation/files/sansation-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

// Arabic: Hs Almaha with fallback to Tajawal
export const fontArabic = Tajawal({
  subsets: ['arabic'],
  variable: '--font-arabic-fallback',
  display: 'swap',
  weight: ['400', '500', '700', '800'],
});

