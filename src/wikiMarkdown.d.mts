export interface Heading { id: string; text: string; level: number }
export function slugOf(s: string): string;
export function headingsOf(md: string): Heading[];
export function textOf(md: string): string;
export function wikiHtml(md: string, sizes?: Record<string, number[]>, credits?: { name?: string; url?: string; files: string[] }): string;
