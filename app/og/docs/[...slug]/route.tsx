import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { getPageImageUrl } from '@/lib/shared';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const revalidate = false;

// The card is always dark, so it uses the lockup and interface ink for dark backgrounds.
const lockup = await readFile(join(process.cwd(), 'public/jigsmith-logo-dark.svg'), 'base64');
const ink = '#efe8d6';
const border = '#3d4472';

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    icon: (
      <img src={`data:image/svg+xml;base64,${lockup}`} alt="Jigsmith" width={429} height={80} />
    ),
    primaryColor: border,
    primaryTextColor: ink,
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImageUrl(page).segments,
  }));
}
