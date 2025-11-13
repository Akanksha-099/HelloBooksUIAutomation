import MailSlurp from 'mailslurp-client';

const DEFAULT_TIMEOUT = 60000; // 60s

export type MailSlurpClient = ReturnType<typeof MailSlurp>;

export function createMailSlurp(apiKey?: string): MailSlurp.MailSlurpApi {
  const key = apiKey ?? process.env.MAILSLURP_API_KEY;
  if (!key) throw new Error('MailSlurp API key not provided. Set MAILSLURP_API_KEY in env.');
  const mailslurp = new MailSlurp.MailSlurpApi({ apiKey: key });
  return mailslurp;
}

export async function createInbox(mailslurp?: MailSlurp.MailSlurpApi) {
  const ms = mailslurp ?? createMailSlurp();
  const inbox = await ms.createInbox();
  return inbox;
}

export async function waitForOTP(inboxId: string, mailslurp?: MailSlurp.MailSlurpApi, timeout = DEFAULT_TIMEOUT) {
  const ms = mailslurp ?? createMailSlurp();
  // Wait for the latest email
  const email = await ms.waitForLatestEmail(inboxId, timeout, true);
  if (!email || !email.body) throw new Error('No email received in timeframe');
  // Extract a 4-8 digit code from the body
  const m = email.body.match(/\b(\d{4,8})\b/);
  if (!m) throw new Error('No OTP/code found in email body');
  return m[1];
}
