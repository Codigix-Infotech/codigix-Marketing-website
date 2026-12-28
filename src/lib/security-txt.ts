import { getSettings } from '@/lib/api';
import { SITE_URL } from '@/lib/config';

/** RFC 9116 security.txt. `Expires` is rolled forward (about 11 months ahead) each time the file is regenerated. */
export async function buildSecurityTxt(): Promise<string> {
  const { contact } = await getSettings();
  const email = contact.email || 'info@codigix.co';
  const expires = new Date(Date.now() + 330 * 24 * 60 * 60 * 1000).toISOString();
  return [
    `Contact: mailto:${email}`,
    `Expires: ${expires}`,
    'Preferred-Languages: en',
    `Canonical: ${SITE_URL}/.well-known/security.txt`,
    '',
  ].join('\n');
}
