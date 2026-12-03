import { og, OG_SIZE, OG_TYPE } from '../../_og/og';

export const alt = 'Kalks on iPhone';
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return og({ kicker: 'IPHONE', title: 'Kalks on iPhone, from your Home Screen.', sub: 'Full screen, like an app. No App Store needed.' });
}
