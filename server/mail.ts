import nodemailer from 'nodemailer';
import type { Enquiry } from '../src/types';

export type SendEnquiry = (enquiry: Enquiry, to: string) => Promise<void>;

/** Returns null when SMTP_URL is not set; enquiries are then only on the admin page. */
export function createMailer(smtpUrl: string | undefined, from: string | undefined): SendEnquiry | null {
  if (!smtpUrl || !from) return null;
  const transport = nodemailer.createTransport(smtpUrl);
  return async (enquiry, to) => {
    const subject = enquiry.kind === 'rug' ? enquiry.rugTitle : enquiry.kind === 'custom' ? 'Custom rug' : 'Question';
    await transport.sendMail({
      from,
      to,
      replyTo: enquiry.email || undefined,
      subject: `New enquiry: ${subject} (${enquiry.name})`,
      text: enquiryText(enquiry),
    });
  };
}

export function enquiryText(enquiry: Enquiry) {
  const lines: [string, string][] = [
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['Country', enquiry.country],
    ['Language', enquiry.lang],
    ['Rug', enquiry.rugTitle],
    ...Object.entries(enquiry.details).map(([k, v]): [string, string] => [k[0].toUpperCase() + k.slice(1), v]),
  ];
  return `${lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${enquiry.message}`.trim();
}
