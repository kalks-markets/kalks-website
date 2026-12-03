/**
 * Where the website hands visitors off.
 *
 * - The Kalks Client Area owns sign-in, registration and every signed-in page. The website links to its own
 *   /auth/login and /auth/register, which redirect there (next.config.mjs) and keep ?ref / utm_* tags
 *   (CampaignForwarder adds remembered first-touch tags to those links on click).
 * - Kalks Trader is the trading terminal.
 */
export const CRM_URL = (process.env.NEXT_PUBLIC_CRM_URL || 'https://app.kalkstrade.com').replace(/\/$/, '');
export const CRM_LOGIN = `${CRM_URL}/login`;
export const CRM_REGISTER = `${CRM_URL}/register`;

export const TRADER_URL = (process.env.NEXT_PUBLIC_TRADER_URL || 'https://trade.kalkstrade.com').replace(/\/$/, '');

/** Links used by buttons across the site. Same-origin, so the redirect keeps query strings. */
export const LOGIN_HREF = '/auth/login';
export const REGISTER_HREF = '/auth/register';

/** Public market data (quotes, instruments, stream). CORS-open, read-only. */
export const MARKET_API = (process.env.NEXT_PUBLIC_MARKET_API || 'https://api.kalkstrade.com').replace(/\/$/, '');
export const MARKET_WS = MARKET_API.replace(/^http/, 'ws') + '/v1/stream';

/** "Try the demo": new visitors sign up first; the Client Area then opens a free demo account in one step. */
export const DEMO_HREF = REGISTER_HREF;

/**
 * Kalks on iPhone (no App Store app yet): the Client Area and Kalks Trader are home-screen web apps (manifest, full
 * screen). The Client Area serves one-tap install profiles (web clip .mobileconfig, unsigned for now, so iOS shows
 * "Not Verified") and its own Download page with the guide.
 */
export const IOS_PROFILE_CLIENT = `${CRM_URL}/ios/profile?app=client`;
export const IOS_PROFILE_TRADER = `${CRM_URL}/ios/profile?app=trader`;
export const CRM_DOWNLOAD = `${CRM_URL}/download`;
