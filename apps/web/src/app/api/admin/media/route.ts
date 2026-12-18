import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { type NextRequest, NextResponse } from 'next/server';
import { getAdminSessionFromRequest } from '@/lib/cms/cmsAuth';
import { getWebRootDir, readCmsStore, writeCmsStore } from '@/lib/cms/cmsStore';
import type { CmsMediaItem, MediaKind } from '@/lib/cms/cmsTypes';

export const dynamic = 'force-dynamic';

const IMAGE_EXTS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.svg',
  '.avif',
  '.ico',
  '.bmp',
]);

const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogg', '.avi', '.mkv']);

const DOC_EXTS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.ppt',
  '.pptx',
  '.txt',
  '.csv',
  '.md',
  '.rtf',
  '.json',
]);

function detectMediaKind(mimeType: string, filename: string): MediaKind | null {
  const ext = path.extname(filename).toLowerCase();
  if (mimeType.startsWith('image/') || IMAGE_EXTS.has(ext)) return 'image';
  if (mimeType.startsWith('video/') || VIDEO_EXTS.has(ext)) return 'video';
  if (
    mimeType.startsWith('application/') ||
    mimeType.startsWith('text/') ||
    DOC_EXTS.has(ext)
  ) {
    return 'doc';
  }
  return null;
}

function sanitizeFilename(original: string): string {
  const ext = path
    .extname(original)
    .toLowerCase()
    .replace(/[^a-z0-9.]/g, '');
  const base = path
    .basename(original, path.extname(original))
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${base || 'asset'}-${Date.now()}${ext || ''}`;
}

export async function POST(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Admin authentication required.' },
      },
      { status: 401 },
    );
  }

  try {
    const formData = await request.formData();
    const files = formData.getAll('files');
    const singleFile = formData.get('file');
    const uploadList = [...files, ...(singleFile ? [singleFile] : [])].filter(
      (item): item is File => item instanceof File && item.size > 0,
    );

    if (uploadList.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: { code: 'BAD_REQUEST', message: 'Please select at least one file.' },
        },
        { status: 400 },
      );
    }

    const uploadsDir = path.join(getWebRootDir(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const store = readCmsStore();
    const created: CmsMediaItem[] = [];

    for (const file of uploadList) {
      const kind = detectMediaKind(file.type || '', file.name);
      if (!kind) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'UNSUPPORTED_FORMAT',
              message: `Unsupported file format for "${file.name}". Upload images, videos, or documents.`,
            },
          },
          { status: 400 },
        );
      }

      if (file.size > 50 * 1024 * 1024) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: 'FILE_TOO_LARGE',
              message: `"${file.name}" exceeds the 50 MB upload limit.`,
            },
          },
          { status: 400 },
        );
      }

      const safeName = sanitizeFilename(file.name);
      const targetPath = path.join(uploadsDir, safeName);
      const arrayBuf = await file.arrayBuffer();
      fs.writeFileSync(targetPath, Buffer.from(arrayBuf));

      const mediaItem: CmsMediaItem = {
        id: `media-${crypto.randomUUID().slice(0, 8)}`,
        name: file.name,
        url: `/uploads/${safeName}`,
        kind,
        mimeType: file.type || 'application/octet-stream',
        sizeBytes: file.size,
        uploadedAt: new Date().toISOString(),
      };
      store.media.unshift(mediaItem);
      created.push(mediaItem);
    }

    writeCmsStore(store);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'UPLOAD_FAILED', message: 'Unable to process media upload.' },
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Admin authentication required.' },
      },
      { status: 401 },
    );
  }

  try {
    const body = (await request.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json(
        { success: false, error: { code: 'BAD_REQUEST', message: 'id is required.' } },
        { status: 400 },
      );
    }

    const store = readCmsStore();
    const target = store.media.find((m) => m.id === body.id);
    if (target && target.url.startsWith('/uploads/')) {
      const diskPath = path.join(
        getWebRootDir(),
        'public',
        target.url.replace(/^\/+/, ''),
      );
      if (fs.existsSync(diskPath)) {
        fs.unlinkSync(diskPath);
      }
    }

    store.media = store.media.filter((m) => m.id !== body.id);
    writeCmsStore(store);
    return NextResponse.json({ success: true, data: { deletedId: body.id } });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: 'BAD_REQUEST', message: 'Invalid request.' } },
      { status: 400 },
    );
  }
}
