import { NextResponse } from 'next/server';
import { getPublishedBlogArticlesFromStore, readCmsStore } from '@/lib/cms/cmsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const store = readCmsStore();
  const { articles, categories } = getPublishedBlogArticlesFromStore();

  const openPositions = store.careerPositions
    .filter((pos) => pos.status === 'open')
    .map((pos) => ({
      id: pos.id,
      title: pos.title,
      department: pos.department,
      employmentType: pos.employmentType,
      location: pos.location,
      experience: pos.experience,
      shortDescription: pos.shortDescription,
      responsibilities: pos.responsibilities,
      qualifications: pos.qualifications,
      isSampleVacancy: pos.isSampleVacancy,
    }));

  return NextResponse.json(
    {
      success: true,
      data: {
        articles,
        categories,
        authors: store.authors,
        navbar: store.navbar,
        footer: store.footer,
        careerPositions: openPositions,
      },
    },
    {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    },
  );
}
