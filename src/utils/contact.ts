import { profile } from '../data/portfolio';

export function getWhatsAppNumber(): string {
    return profile.phone.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(message: string): string {
    return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function downloadVCard(): void {
    const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${profile.name}`,
        'N:Kennedy;Wambia;;;',
        `TITLE:${profile.role}`,
        `TEL;TYPE=CELL:${profile.phone.replace(/\s+/g, '')}`,
        `EMAIL;TYPE=INTERNET:${profile.email}`,
        `ADR;TYPE=WORK:;;Kisumu;;Kenya`,
        'URL:https://wk-three.vercel.app/',
        `NOTE:${profile.summary}`,
        'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Wambia-Kennedy.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

export function estimateReadTime(htmlContent: string): string {
    const plain = htmlContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const words = plain ? plain.split(' ').length : 0;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}

export function normalizeExternalUrl(url: string): string {
    if (!url || url === '#') return '#';
    return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
}
