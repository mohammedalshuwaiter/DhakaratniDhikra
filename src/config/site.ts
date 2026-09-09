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
    whatsappMessage: string;
    whatsappUrl: string;
    email?: string;
    instagramUrl?: string;
    facebookUrl?: string;
  };
  booking: {
    googleCalendarUrl: string;
    title: string;
    description: string;
  };
  navigation: NavItem[];
}

export const siteConfig: SiteConfig = {
  name: "ذكرتني ذكرى",
  specialistName: "أ. ذكرى علي عثمان",
  specialistRole: "أخصائية تربوية",
  tagline: "نذكر بحب لنربي بوعي",
  description: "أول منصة يمنية تربوية توعوية، معكِ خطوة بخطوة لأمومة أكثر سعادة وفعالية واستقراراً.",
  contact: {
    whatsappNumber: "+967771268313",
    whatsappMessage: "السلام عليكم أ. ذكرى، أرغب في حجز استشارة تربوية.",
    whatsappUrl: "https://wa.me/967771268313?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%A3.%20%D8%B0%D9%83%D8%B1%D9%89%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%AD%D8%AC%D8%B2%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D8%AA%D8%B1%D8%A8%D9%88%D9%8A%D8%A9.",
    email: "contact@dhakaratni-dhikra.com",
    instagramUrl: "", // غير متوفر حالياً
    facebookUrl: "",  // غير متوفر حالياً
  },
  booking: {
    googleCalendarUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ32H3pggeVdHJxrRfER0srobftJXBvLLl_2O6A0CB4VE8ouzRgFt6cZPlECVpH8ZczC4fP9WoRW?gv=true",
    title: "احجزي استشارتك التربوية",
    description: "اختاري الوقت واليوم المناسبين لكِ بسهولة، وابدئي جلسة إرشادية خاصة وآمنة مع أ. ذكرى علي عثمان.",
  },
  navigation: [
    { label: "الرئيسية", href: "/" },
    { label: "من نحن", href: "/about" },
    { label: "خدماتنا", href: "/services" },
    { label: "المدونة", href: "/blog" },
    { label: "تواصلي معنا", href: "/contact" },
  ],
};
