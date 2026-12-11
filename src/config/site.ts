/**
 * Central Configuration for Dhakaratni Dhikra Platform
 * ملف الإعدادات المركزي لمنصة "ذكرتني ذكرى"
 * يتيح التحكم الكامل بجميع بيانات التواصل، روابط الحجز، والشعار في مكان واحد.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  specialistName: string;
  specialistRole: string;
  tagline: string;
  description: string;
  contact: {
    whatsappNumber: string;
    whatsappLocalNumber: string;
    whatsappRaw: string;
    whatsappLabel: string;
    phoneUrl: string;
    whatsappMessage: string;
    whatsappUrl: string;
    whatsappChannelUrl: string;
    email: string;
    instagramUrl: string;
    facebookUrl: string;
  };
  booking: {
    googleCalendarUrl: string;
    onlineCalendarUrl: string;
    inPersonCalendarUrl: string;
    title: string;
    description: string;
  };
  navigation: NavItem[];
}

export const siteConfig: SiteConfig = {
  name: 'ذكرتني ذكرى',
  specialistName: 'أ. ذكرى علي عثمان',
  specialistRole: 'أخصائية تربوية',
  tagline: 'نذكر بحب لنربي بوعي',
  description: 'أول منصة يمنية تربوية توعوية، معكِ خطوة بخطوة لأمومة أكثر سعادة وفعالية واستقراراً.',
  contact: {
    whatsappNumber: '+967 777 856 293',
    whatsappLocalNumber: '777856293',
    whatsappRaw: '967777856293',
    whatsappLabel: 'منصة ذكّرتني ذكرى — قسم الاستشارات',
    phoneUrl: 'tel:+967777856293',
    whatsappMessage: 'السلام عليكم أ. ذكرى، أرغب في حجز استشارة تربوية.',
    whatsappUrl:
      'https://wa.me/967777856293?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%A3.%20%D8%B0%D9%83%D8%B1%D9%89%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%AD%D8%AC%D8%B2%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D8%AA%D8%B1%D8%A8%D9%88%D9%8A%D8%A9.',
    whatsappChannelUrl: 'https://whatsapp.com/channel/0029VbApYxiJpe8dcx8fx03U',
    email: 'Dhkrtnydhkry@gmail.com',
    facebookUrl: 'https://www.facebook.com/share/18mVnBifEK/',
    instagramUrl: 'https://www.instagram.com/dakartny?dmpr=MTl6ZnV3bWxkbGcxNQ==',
  },
  booking: {
    googleCalendarUrl:
      'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2gx0H3WdUT7ozG0iSe57vGWHE1cnmT5Q5E3KxNpXoIJLx_NBuQQGn83aQNeyIxICaoR2INnygE?gv=true',
    onlineCalendarUrl:
      'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2gx0H3WdUT7ozG0iSe57vGWHE1cnmT5Q5E3KxNpXoIJLx_NBuQQGn83aQNeyIxICaoR2INnygE?gv=true',
    inPersonCalendarUrl: '',
    title: 'احجزي استشارتك التربوية',
    description:
      'اختاري الوقت واليوم المناسبين لكِ بسهولة، وابدئي جلسة إرشادية خاصة وآمنة مع أ. ذكرى علي عثمان.',
  },
  navigation: [
    { label: 'الرئيسية', href: '/' },
    { label: 'من نحن', href: '/about' },
    { label: 'خدماتنا', href: '/services' },
    { label: 'المدونة', href: '/blog' },
    { label: 'تواصلي معنا', href: '/contact' },
  ],
};
