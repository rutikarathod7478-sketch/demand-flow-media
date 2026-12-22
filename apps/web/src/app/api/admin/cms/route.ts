import crypto from 'node:crypto';
import { type NextRequest, NextResponse } from 'next/server';
import { getAdminSessionFromRequest } from '@/lib/cms/cmsAuth';
import {
  formatPublishedLabel,
  getDefaultFooterConfig,
  getDefaultNavbarConfig,
  readCmsStore,
  slugifyText,
  writeCmsStore,
} from '@/lib/cms/cmsStore';
import type {
  BlogStatus,
  CmsAuthor,
  CmsBlogPost,
  CmsCareerApplication,
  CmsCareerPosition,
  CmsCategory,
  CmsFooterConfig,
  CmsInboundLead,
  CmsNavbarConfig,
} from '@/lib/cms/cmsTypes';

export const dynamic = 'force-dynamic';

function unauthorized() {
  return NextResponse.json(
    {
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Admin authentication required.' },
    },
    { status: 401 },
  );
}

function badRequest(message: string) {
  return NextResponse.json(
    { success: false, error: { code: 'BAD_REQUEST', message } },
    { status: 400 },
  );
}

export async function GET(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) return unauthorized();

  const store = readCmsStore();
  return NextResponse.json({ success: true, data: store });
}

export async function POST(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) return unauthorized();

  try {
    const body = (await request.json()) as {
      resource: string;
      payload?: Record<string, unknown>;
    };

    const store = readCmsStore();
    const nowIso = new Date().toISOString();

    switch (body.resource) {
      case 'category': {
        const p = body.payload ?? {};
        const name = String(p.name ?? '').trim();
        if (!name) return badRequest('Category name is required.');
        const slug = slugifyText(String(p.slug ?? '') || name);
        if (!slug) return badRequest('Category slug is required.');
        if (store.categories.some((c) => c.slug === slug)) {
          return badRequest(`Category slug "${slug}" already exists.`);
        }
        const category: CmsCategory = {
          id: `cat-${crypto.randomUUID().slice(0, 8)}`,
          name,
          slug,
          description: String(p.description ?? '').trim(),
          createdAt: nowIso,
        };
        store.categories.push(category);
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: category }, { status: 201 });
      }

      case 'author': {
        const p = body.payload ?? {};
        const name = String(p.name ?? '').trim();
        const email = String(p.email ?? '').trim();
        const designation = String(p.designation ?? '').trim();
        if (!name) return badRequest('Author name is required.');
        const author: CmsAuthor = {
          id: `author-${crypto.randomUUID().slice(0, 8)}`,
          name,
          photo: String(p.photo ?? '').trim() || '/images/brand/demandflow-logo.svg',
          email: email || `${slugifyText(name)}@demandflowmedia.com`,
          shortBio: String(p.shortBio ?? '').trim(),
          designation: designation || 'Editorial Contributor',
          createdAt: nowIso,
        };
        store.authors.push(author);
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: author }, { status: 201 });
      }

      case 'blog': {
        const p = body.payload ?? {};
        const title = String(p.title ?? '').trim();
        const excerpt = String(p.excerpt ?? '').trim();
        if (!title) return badRequest('Blog title is required.');

        let baseSlug = slugifyText(String(p.slug ?? '') || title);
        if (!baseSlug) baseSlug = `post-${Date.now()}`;
        let uniqueSlug = baseSlug;
        let suffix = 2;
        while (store.blogs.some((b) => b.slug === uniqueSlug)) {
          uniqueSlug = `${baseSlug}-${suffix++}`;
        }

        const cat =
          store.categories.find((c) => c.id === p.categoryId) ??
          store.categories.find((c) => c.name === p.categoryName) ??
          store.categories[0];

        const author = store.authors.find((a) => a.id === p.authorId) ?? store.authors[0];

        const status = (
          ['published', 'draft', 'scheduled', 'archived'].includes(String(p.status))
            ? String(p.status)
            : 'draft'
        ) as BlogStatus;

        const rawDate = String(p.publishedAt ?? '').trim() || nowIso.slice(0, 10);
        const rawSections = Array.isArray(p.sections) ? p.sections : [];
        const sections = rawSections
          .map((s) => {
            const sec = s as { heading?: string; paragraphs?: string[] | string };
            const heading = String(sec.heading ?? '').trim();
            const paragraphs = Array.isArray(sec.paragraphs)
              ? sec.paragraphs.map((x) => String(x).trim()).filter(Boolean)
              : String(sec.paragraphs ?? '')
                  .split(/\n{2,}/)
                  .map((x) => x.trim())
                  .filter(Boolean);
            return { heading: heading || 'Key Insights', paragraphs };
          })
          .filter((s) => s.paragraphs.length > 0);

        const post: CmsBlogPost = {
          id: `art-${crypto.randomUUID().slice(0, 8)}`,
          slug: uniqueSlug,
          title,
          excerpt: excerpt || title,
          categoryId: cat?.id ?? 'cat-1',
          categoryName: cat?.name ?? 'Demand Generation',
          authorId: author?.id ?? 'author-1',
          authorName: author?.name ?? 'DemandFlow Editorial Team',
          authorRole: author?.designation ?? 'Demand Architecture Desk',
          authorPhoto: author?.photo,
          status,
          publishedAt: rawDate,
          publishedLabel: formatPublishedLabel(rawDate),
          scheduledFor:
            status === 'scheduled' ? String(p.scheduledFor ?? rawDate) : undefined,
          readingTimeMinutes: Math.max(1, Number(p.readingTimeMinutes ?? 5) || 5),
          featured: Boolean(p.featured),
          isSampleContent: false,
          coverImage:
            String(p.coverImage ?? '').trim() || '/images/blog/cover-01-iqa-signals.jpg',
          coverAlt: String(p.coverAlt ?? '').trim() || title,
          tags: Array.isArray(p.tags)
            ? p.tags.map((t) => String(t).trim()).filter(Boolean)
            : String(p.tags ?? '')
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean),
          sections:
            sections.length > 0
              ? sections
              : [
                  {
                    heading: 'Overview',
                    paragraphs: [excerpt || title],
                  },
                ],
          updatedAt: nowIso,
        };

        if (post.featured) {
          store.blogs = store.blogs.map((b) => ({ ...b, featured: false }));
        }
        store.blogs.unshift(post);
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: post }, { status: 201 });
      }

      case 'inboundLead': {
        const p = body.payload ?? {};
        const fullName = String(p.fullName ?? '').trim();
        const businessEmail = String(p.businessEmail ?? '').trim();
        if (!fullName || !businessEmail) {
          return badRequest('Lead name and business email are required.');
        }
        const lead: CmsInboundLead = {
          id: `lead-${crypto.randomUUID().slice(0, 8)}`,
          referenceCode: `DF-ENQ-${nowIso.slice(0, 10).replace(/-/g, '')}-${crypto
            .randomUUID()
            .slice(0, 6)
            .toUpperCase()}`,
          fullName,
          businessEmail,
          phone: String(p.phone ?? '').trim() || '—',
          companyName: String(p.companyName ?? '').trim() || '—',
          country: String(p.country ?? '').trim() || 'Global',
          serviceInterestedIn:
            String(p.serviceInterestedIn ?? '').trim() || 'Account-Based Marketing',
          monthlyBudget: String(p.monthlyBudget ?? '').trim() || 'TBD',
          referralSource: String(p.referralSource ?? '').trim() || 'Direct',
          message: String(p.message ?? '').trim(),
          status: 'new',
          notes: String(p.notes ?? '').trim(),
          submittedAt: nowIso,
        };
        store.inboundLeads.unshift(lead);
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: lead }, { status: 201 });
      }

      case 'careerPosition': {
        const p = body.payload ?? {};
        const title = String(p.title ?? '').trim();
        if (!title) return badRequest('Position title is required.');
        const position: CmsCareerPosition = {
          id: `job-${crypto.randomUUID().slice(0, 8)}`,
          title,
          department: String(p.department ?? '').trim() || 'Software Development',
          employmentType: (['Full-Time', 'Contract', 'Internship'].includes(
            String(p.employmentType),
          )
            ? String(p.employmentType)
            : 'Full-Time') as CmsCareerPosition['employmentType'],
          location: (['Remote', 'Hybrid', 'On-Site'].includes(String(p.location))
            ? String(p.location)
            : 'Hybrid') as CmsCareerPosition['location'],
          experience: String(p.experience ?? '').trim() || '2–4 years experience',
          shortDescription: String(p.shortDescription ?? '').trim(),
          responsibilities: Array.isArray(p.responsibilities)
            ? p.responsibilities.map((x) => String(x).trim()).filter(Boolean)
            : String(p.responsibilities ?? '')
                .split('\n')
                .map((x) => x.trim())
                .filter(Boolean),
          qualifications: Array.isArray(p.qualifications)
            ? p.qualifications.map((x) => String(x).trim()).filter(Boolean)
            : String(p.qualifications ?? '')
                .split('\n')
                .map((x) => x.trim())
                .filter(Boolean),
          status: (['open', 'draft', 'closed'].includes(String(p.status))
            ? String(p.status)
            : 'open') as CmsCareerPosition['status'],
          isSampleVacancy: false,
          updatedAt: nowIso,
        };
        store.careerPositions.unshift(position);
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: position }, { status: 201 });
      }

      case 'resetNavbar': {
        store.navbar = getDefaultNavbarConfig();
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: store.navbar });
      }

      case 'resetFooter': {
        store.footer = getDefaultFooterConfig();
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: store.footer });
      }

      default:
        return badRequest(`Unsupported CMS resource: ${body.resource}`);
    }
  } catch {
    return badRequest('Invalid request payload.');
  }
}

export async function PUT(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) return unauthorized();

  try {
    const body = (await request.json()) as {
      resource: string;
      id?: string;
      payload?: Record<string, unknown>;
    };

    const store = readCmsStore();
    const nowIso = new Date().toISOString();

    switch (body.resource) {
      case 'category': {
        const idx = store.categories.findIndex((c) => c.id === body.id);
        if (idx === -1) return badRequest('Category not found.');
        const current = store.categories[idx]!;
        const p = body.payload ?? {};
        const name = String(p.name ?? current.name).trim();
        const slug = slugifyText(String(p.slug ?? current.slug) || name);
        if (!name || !slug) return badRequest('Category name and slug required.');
        if (store.categories.some((c) => c.slug === slug && c.id !== current.id)) {
          return badRequest(`Category slug "${slug}" already exists.`);
        }
        const updated: CmsCategory = {
          ...current,
          name,
          slug,
          description: String(p.description ?? current.description).trim(),
        };
        store.categories[idx] = updated;
        store.blogs = store.blogs.map((b) =>
          b.categoryId === updated.id ? { ...b, categoryName: updated.name } : b,
        );
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: updated });
      }

      case 'author': {
        const idx = store.authors.findIndex((a) => a.id === body.id);
        if (idx === -1) return badRequest('Author not found.');
        const current = store.authors[idx]!;
        const p = body.payload ?? {};
        const updated: CmsAuthor = {
          ...current,
          name: String(p.name ?? current.name).trim() || current.name,
          photo: String(p.photo ?? current.photo).trim() || current.photo,
          email: String(p.email ?? current.email).trim() || current.email,
          shortBio: String(p.shortBio ?? current.shortBio).trim(),
          designation:
            String(p.designation ?? current.designation).trim() || current.designation,
        };
        store.authors[idx] = updated;
        store.blogs = store.blogs.map((b) =>
          b.authorId === updated.id
            ? {
                ...b,
                authorName: updated.name,
                authorRole: updated.designation,
                authorPhoto: updated.photo,
              }
            : b,
        );
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: updated });
      }

      case 'blog': {
        const idx = store.blogs.findIndex((b) => b.id === body.id);
        if (idx === -1) return badRequest('Blog post not found.');
        const current = store.blogs[idx]!;
        const p = body.payload ?? {};

        const cat =
          store.categories.find((c) => c.id === p.categoryId) ??
          store.categories.find((c) => c.name === p.categoryName) ??
          store.categories.find((c) => c.id === current.categoryId);

        const author =
          store.authors.find((a) => a.id === p.authorId) ??
          store.authors.find((a) => a.id === current.authorId);

        const nextSlug = p.slug ? slugifyText(String(p.slug)) : current.slug;
        if (!nextSlug) return badRequest('Slug cannot be empty.');
        if (store.blogs.some((b) => b.slug === nextSlug && b.id !== current.id)) {
          return badRequest(`Blog slug "${nextSlug}" already exists.`);
        }

        const nextStatus = (
          p.status &&
          ['published', 'draft', 'scheduled', 'archived'].includes(String(p.status))
            ? String(p.status)
            : current.status
        ) as BlogStatus;

        const nextPublishedAt =
          String(p.publishedAt ?? current.publishedAt).trim() || current.publishedAt;

        let nextSections = current.sections;
        if (Array.isArray(p.sections)) {
          nextSections = p.sections
            .map((s) => {
              const sec = s as { heading?: string; paragraphs?: string[] | string };
              const heading = String(sec.heading ?? '').trim();
              const paragraphs = Array.isArray(sec.paragraphs)
                ? sec.paragraphs.map((x) => String(x).trim()).filter(Boolean)
                : String(sec.paragraphs ?? '')
                    .split(/\n{2,}/)
                    .map((x) => x.trim())
                    .filter(Boolean);
              return { heading: heading || 'Key Insights', paragraphs };
            })
            .filter((s) => s.paragraphs.length > 0);
        }

        const nextFeatured =
          p.featured !== undefined ? Boolean(p.featured) : current.featured;

        const updated: CmsBlogPost = {
          ...current,
          title: String(p.title ?? current.title).trim() || current.title,
          slug: nextSlug,
          excerpt: String(p.excerpt ?? current.excerpt).trim(),
          categoryId: cat?.id ?? current.categoryId,
          categoryName: cat?.name ?? current.categoryName,
          authorId: author?.id ?? current.authorId,
          authorName: author?.name ?? current.authorName,
          authorRole: author?.designation ?? current.authorRole,
          authorPhoto: author?.photo ?? current.authorPhoto,
          status: nextStatus,
          publishedAt: nextPublishedAt,
          publishedLabel: formatPublishedLabel(nextPublishedAt),
          scheduledFor:
            nextStatus === 'scheduled'
              ? String(p.scheduledFor ?? nextPublishedAt)
              : undefined,
          readingTimeMinutes:
            p.readingTimeMinutes !== undefined
              ? Math.max(1, Number(p.readingTimeMinutes) || 1)
              : current.readingTimeMinutes,
          featured: nextFeatured,
          coverImage:
            String(p.coverImage ?? current.coverImage).trim() || current.coverImage,
          coverAlt: String(p.coverAlt ?? current.coverAlt).trim() || current.coverAlt,
          tags:
            p.tags !== undefined
              ? Array.isArray(p.tags)
                ? p.tags.map((t) => String(t).trim()).filter(Boolean)
                : String(p.tags)
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
              : current.tags,
          sections: nextSections.length > 0 ? nextSections : current.sections,
          updatedAt: nowIso,
        };

        if (nextFeatured) {
          store.blogs = store.blogs.map((b) =>
            b.id === updated.id ? updated : { ...b, featured: false },
          );
        } else {
          store.blogs[idx] = updated;
        }
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: updated });
      }

      case 'navbar': {
        store.navbar = (body.payload ?? store.navbar) as unknown as CmsNavbarConfig;
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: store.navbar });
      }

      case 'footer': {
        store.footer = (body.payload ?? store.footer) as unknown as CmsFooterConfig;
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: store.footer });
      }

      case 'inboundLead': {
        const idx = store.inboundLeads.findIndex((l) => l.id === body.id);
        if (idx === -1) return badRequest('Inbound lead not found.');
        const current = store.inboundLeads[idx]!;
        const p = body.payload ?? {};
        const updated: CmsInboundLead = {
          ...current,
          status: (p.status as CmsInboundLead['status']) ?? current.status,
          notes: p.notes !== undefined ? String(p.notes) : current.notes,
        };
        store.inboundLeads[idx] = updated;
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: updated });
      }

      case 'careerPosition': {
        const idx = store.careerPositions.findIndex((j) => j.id === body.id);
        if (idx === -1) return badRequest('Career position not found.');
        const current = store.careerPositions[idx]!;
        const p = body.payload ?? {};
        const updated: CmsCareerPosition = {
          ...current,
          title: String(p.title ?? current.title).trim() || current.title,
          department:
            String(p.department ?? current.department).trim() || current.department,
          employmentType:
            (p.employmentType as CmsCareerPosition['employmentType']) ??
            current.employmentType,
          location: (p.location as CmsCareerPosition['location']) ?? current.location,
          experience:
            String(p.experience ?? current.experience).trim() || current.experience,
          shortDescription: String(p.shortDescription ?? current.shortDescription).trim(),
          responsibilities: Array.isArray(p.responsibilities)
            ? p.responsibilities.map((x) => String(x).trim()).filter(Boolean)
            : typeof p.responsibilities === 'string'
              ? p.responsibilities
                  .split('\n')
                  .map((x) => x.trim())
                  .filter(Boolean)
              : current.responsibilities,
          qualifications: Array.isArray(p.qualifications)
            ? p.qualifications.map((x) => String(x).trim()).filter(Boolean)
            : typeof p.qualifications === 'string'
              ? p.qualifications
                  .split('\n')
                  .map((x) => x.trim())
                  .filter(Boolean)
              : current.qualifications,
          status: (p.status as CmsCareerPosition['status']) ?? current.status,
          updatedAt: nowIso,
        };
        store.careerPositions[idx] = updated;
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: updated });
      }

      case 'careerApplication': {
        const idx = store.careerApplications.findIndex((a) => a.id === body.id);
        if (idx === -1) return badRequest('Career application not found.');
        const current = store.careerApplications[idx]!;
        const p = body.payload ?? {};
        const updated: CmsCareerApplication = {
          ...current,
          status: (p.status as CmsCareerApplication['status']) ?? current.status,
        };
        store.careerApplications[idx] = updated;
        writeCmsStore(store);
        return NextResponse.json({ success: true, data: updated });
      }

      default:
        return badRequest(`Unsupported CMS resource: ${body.resource}`);
    }
  } catch {
    return badRequest('Invalid update payload.');
  }
}

export async function DELETE(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) return unauthorized();

  try {
    const body = (await request.json()) as { resource?: string; id?: string };
    const { resource, id } = body;
    if (!resource || !id) return badRequest('resource and id are required.');

    const store = readCmsStore();
    switch (resource) {
      case 'blog':
        store.blogs = store.blogs.filter((b) => b.id !== id);
        break;
      case 'category':
        store.categories = store.categories.filter((c) => c.id !== id);
        break;
      case 'author':
        store.authors = store.authors.filter((a) => a.id !== id);
        break;
      case 'inboundLead':
        store.inboundLeads = store.inboundLeads.filter((l) => l.id !== id);
        break;
      case 'careerPosition':
        store.careerPositions = store.careerPositions.filter((j) => j.id !== id);
        break;
      case 'careerApplication':
        store.careerApplications = store.careerApplications.filter((a) => a.id !== id);
        break;
      default:
        return badRequest(`Unsupported resource: ${resource}`);
    }

    writeCmsStore(store);
    return NextResponse.json({ success: true, data: { deletedId: id } });
  } catch {
    return badRequest('Invalid delete payload.');
  }
}
