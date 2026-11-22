import type { Metadata } from 'next';
import { alternatePaths } from './content';
export const origin = 'https://vietnamlawyer.ai';
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const vi = path === '/vi' || path.startsWith('/vi/');
  const distinct = new Set(['/legal-fde','/vi/legal-fde','/contact','/vi/lien-he','/ai-enabled-business-solutions','/vi/giai-phap-ai-doanh-nghiep','/data-ai-governance','/vi/quan-tri-du-lieu-ai','/ai-training','/vi/dao-tao-ai']);
  const pair = path !== '/' && path !== '/vi' && !distinct.has(path) ? alternatePaths[path] : undefined;
  return { title: { absolute: title }, description, alternates: { canonical: origin+path, ...(pair ? { languages: { en: origin+(vi?pair:path), vi: origin+(vi?path:pair) } } : {}) }, openGraph: { title, description, url: origin+path, locale: vi?'vi_VN':'en_US', type:'website', siteName:'Franc Liu', images:[{url:origin+'/og-legal-counselor.png',width:1200,height:630}] }, twitter:{card:'summary_large_image',title,description,images:[origin+'/og-legal-counselor.png']} };
}
