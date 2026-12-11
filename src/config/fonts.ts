/**
 * Modular Font Configuration for Dhakaratni Dhikra Platform
 * إعدادات الخطوط المركزية — لتغيير عائلة الخطوط في كامل الموقع، عدّل قيمة activeFontPreset فقط.
 */

export interface FontPreset {
  id: string;
  label: string;
  googleFontsUrl: string;
  sans: string;
  heading: string;
  hand: string;
}

export const fontPresets = {
  'warm-editorial': {
    id: 'warm-editorial',
    label: 'دافئ حديث (Alexandria + Tajawal + Aref Ruqaa)',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700;800&family=Aref+Ruqaa:wght@400;700&family=Tajawal:wght@300;400;500;700;800&display=swap',
    sans: '"Tajawal", system-ui, -apple-system, sans-serif',
    heading: '"Alexandria", "Tajawal", system-ui, sans-serif',
    hand: '"Aref Ruqaa", serif',
  },
  'soft-modern': {
    id: 'soft-modern',
    label: 'ناعم معاصر (Readex Pro + Marhey)',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Marhey:wght@400;600;700&family=Readex+Pro:wght@300;400;500;600;700&display=swap',
    sans: '"Readex Pro", system-ui, -apple-system, sans-serif',
    heading: '"Readex Pro", system-ui, sans-serif',
    hand: '"Marhey", cursive, sans-serif',
  },
  'friendly-rounded': {
    id: 'friendly-rounded',
    label: 'ودي مستدير (Rubik + Baloo Bhaijaan 2 + Marhey)',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;600;700;800&family=Marhey:wght@400;600;700&family=Rubik:wght@300;400;500;600;700&display=swap',
    sans: '"Rubik", system-ui, -apple-system, sans-serif',
    heading: '"Baloo Bhaijaan 2", "Rubik", system-ui, sans-serif',
    hand: '"Marhey", cursive, sans-serif',
  },
  'classic-calm': {
    id: 'classic-calm',
    label: 'كلاسيكي هادئ (Cairo + Amiri)',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@300;400;500;600;700;800&display=swap',
    sans: '"Cairo", system-ui, -apple-system, sans-serif',
    heading: '"Cairo", system-ui, sans-serif',
    hand: '"Amiri", serif',
  },
} as const satisfies Record<string, FontPreset>;

export type FontPresetKey = keyof typeof fontPresets;

/** غيّر هذا المفتاح لتبديل عائلة الخطوط في كامل المنصة فوراً */
export const activeFontPreset: FontPresetKey = 'warm-editorial';

export const activeFonts: FontPreset = fontPresets[activeFontPreset];
