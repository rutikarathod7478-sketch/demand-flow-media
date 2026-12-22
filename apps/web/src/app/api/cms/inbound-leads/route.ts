import crypto from 'node:crypto';
import { type NextRequest, NextResponse } from 'next/server';
import { readCmsStore, writeCmsStore } from '@/lib/cms/cmsStore';
import type { CmsCareerApplication, CmsInboundLead } from '@/lib/cms/cmsTypes';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      kind?: 'lead' | 'careerApplication';
      data?: Record<string, unknown>;
    };

    const store = readCmsStore();
    const nowIso = new Date().toISOString();
    const d = body.data ?? {};

    if (body.kind === 'careerApplication') {
      const fullName = String(d.fullName ?? '').trim();
      const email = String(d.email ?? '').trim();
      if (!fullName || !email) {
        return NextResponse.json(
          { success: false, error: { code: 'BAD_REQUEST', message: 'Invalid data.' } },
          { status: 400 },
        );
      }
      const app: CmsCareerApplication = {
        id: `app-${crypto.randomUUID().slice(0, 8)}`,
        referenceCode:
          String(d.referenceCode ?? '').trim() ||
          `DF-APP-${nowIso.slice(0, 10).replace(/-/g, '')}-${crypto
            .randomUUID()
            .slice(0, 6)
            .toUpperCase()}`,
        fullName,
        email,
        phone: String(d.phone ?? '').trim(),
        position: String(d.position ?? '').trim(),
        department: String(d.department ?? '').trim(),
        totalExperience: String(d.totalExperience ?? '').trim(),
        currentLocation: String(d.currentLocation ?? '').trim(),
        linkedinUrl: String(d.linkedinUrl ?? '').trim(),
        message: String(d.message ?? '').trim(),
        resumeFileName: String(d.resumeFileName ?? '').trim() || 'resume.pdf',
        status: 'new',
        submittedAt: String(d.submittedAt ?? nowIso),
      };
      store.careerApplications.unshift(app);
      writeCmsStore(store);
      return NextResponse.json({ success: true, data: app }, { status: 201 });
    }

    const fullName = String(d.fullName ?? '').trim();
    const businessEmail = String(d.businessEmail ?? '').trim();
    if (!fullName || !businessEmail) {
      return NextResponse.json(
        { success: false, error: { code: 'BAD_REQUEST', message: 'Invalid lead.' } },
        { status: 400 },
      );
    }

    const lead: CmsInboundLead = {
      id: `lead-${crypto.randomUUID().slice(0, 8)}`,
      referenceCode:
        String(d.referenceCode ?? '').trim() ||
        `DF-ENQ-${nowIso.slice(0, 10).replace(/-/g, '')}-${crypto
          .randomUUID()
          .slice(0, 6)
          .toUpperCase()}`,
      fullName,
      businessEmail,
      phone: String(d.phone ?? '').trim(),
      companyName: String(d.companyName ?? '').trim(),
      country: String(d.country ?? '').trim(),
      serviceInterestedIn: String(d.serviceInterestedIn ?? '').trim(),
      monthlyBudget: String(d.monthlyBudget ?? '').trim(),
      referralSource: String(d.referralSource ?? '').trim(),
      message: String(d.message ?? '').trim(),
      status: 'new',
      notes: '',
      submittedAt: String(d.submittedAt ?? nowIso),
    };
    store.inboundLeads.unshift(lead);
    writeCmsStore(store);
    return NextResponse.json({ success: true, data: lead }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: 'BAD_REQUEST', message: 'Invalid payload.' } },
      { status: 400 },
    );
  }
}
