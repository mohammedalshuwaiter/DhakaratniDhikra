import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(), // e.g. "سلوك الطفل", "مشاعر وتواصل", "المدرسة والبيئة"
    type: z.enum(['مقال', 'نصيحة', 'فيديو']),
    publishDate: z.string(),
    author: z.string().default('أ. ذكرى علي عثمان'),
    readTime: z.string().default('4 دقائق قراءة'),
    pinned: z.boolean().default(false),
    videoUrl: z.string().url().optional(),
  }),
});

export const collections = {
  blog: blogCollection,
};
