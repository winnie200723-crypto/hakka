import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest { return { name: 'HakkaCommute 都會客語通', short_name: '客語通', description: '每天通勤 3 分鐘，講出你的現代客語。', start_url: '/', display: 'standalone', background_color: '#fffaf5', theme_color: '#1E3A8A', lang: 'zh-TW' }; }
