// Catálogo de /planes. Única fuente de precios: la usan tanto el HTML como la calculadora.
// Todos los valores en CLP netos; `pauta` es la inversión publicitaria mínima en USD.

export interface Item {
  id: string;
  name: string;
  desc?: string;
  /** Precio mensual o de pago único, según `period` del grupo. */
  price: number;
  /** Si existe, el ítem permite elegir cobro Mensual (price) o Anual (yearly). */
  yearly?: number;
  pauta?: number;
}

export interface Group {
  id: string;
  title: string;
  /** single: máximo 1 · multi: activar/desactivar · counter: cantidad +/- */
  mode: 'single' | 'multi' | 'counter';
  period: 'mensual' | 'unico';
  items: Item[];
}

export interface Section {
  id: string;
  label: string;
  title: string;
  note?: string;
  groups: Group[];
}

export const sections: Section[] = [
  {
    id: 'publicidad',
    label: 'Publicidad',
    title: 'Campañas de Publicidad Digital',
    note: 'Ningún plan incluye creación ni edición de imágenes o videos. Puedes sumar paquetes de edición más abajo.',
    groups: [
      {
        id: 'google',
        title: 'Google Ads',
        mode: 'single',
        period: 'mensual',
        items: [
          { id: 'google-starter', name: 'Starter', price: 120000, pauta: 100, desc: '1 campaña Search.' },
          { id: 'google-grow', name: 'Grow', price: 210000, pauta: 300, desc: '1 Search + 1 Demand Gen (Display + YouTube).' },
          { id: 'google-pro', name: 'Pro', price: 320000, pauta: 600, desc: '1-2 Search + 1-2 Demand Gen.' },
          { id: 'google-scale', name: 'Scale', price: 450000, pauta: 900, desc: '2 Search + 2 Demand Gen.' },
        ],
      },
      {
        id: 'meta',
        title: 'Meta Ads (Instagram y Facebook)',
        mode: 'single',
        period: 'mensual',
        items: [
          { id: 'meta-starter', name: 'Starter', price: 110000, pauta: 100, desc: '1 campaña.' },
          { id: 'meta-growth', name: 'Growth', price: 195000, pauta: 300, desc: '1 campaña + 1 remarketing.' },
          { id: 'meta-pro', name: 'Pro', price: 300000, pauta: 600, desc: '1-2 campañas + 1-2 remarketing.' },
          { id: 'meta-scale', name: 'Scale', price: 430000, pauta: 900, desc: '2 campañas + 2 remarketing.' },
        ],
      },
      {
        id: 'tiktok',
        title: 'TikTok Ads',
        mode: 'single',
        period: 'mensual',
        items: [
          { id: 'tiktok-basic', name: 'Basic', price: 175000, pauta: 600, desc: '1 campaña.' },
          { id: 'tiktok-esencial', name: 'Esencial', price: 320000, pauta: 900, desc: '1 campaña + 1 remarketing.' },
          { id: 'tiktok-enterprise', name: 'Enterprise', price: 480000, pauta: 1500, desc: '2 campañas + 2 remarketing.' },
        ],
      },
      {
        id: 'chatgpt',
        title: 'ChatGPT Ads',
        mode: 'single',
        period: 'mensual',
        items: [
          { id: 'chatgpt-initial', name: 'Initial', price: 210000, pauta: 750, desc: '1 campaña.' },
          { id: 'chatgpt-plus', name: 'Plus', price: 390000, pauta: 1500, desc: '1 campaña + 1 remarketing.' },
          { id: 'chatgpt-full', name: 'Full', price: 570000, pauta: 2500, desc: '2 campañas + 2 remarketing.' },
        ],
      },
      {
        id: 'edicion',
        title: 'Add-ons de Edición de Creativos',
        mode: 'counter',
        period: 'unico',
        items: [
          { id: 'edicion-estaticas', name: 'Pack 4 Piezas Estáticas / Carruseles', price: 50000, desc: 'Adaptación y diseño sobre material base.' },
          { id: 'edicion-videos', name: 'Pack 4 Videos Cortos / Ads', price: 85000, desc: 'Edición dinámica, cortes y subtítulos sobre material grabado por el cliente.' },
        ],
      },
    ],
  },
  {
    id: 'web',
    label: 'Web y Ecommerce',
    title: 'Sitios Web y Ecommerce',
    groups: [
      {
        id: 'desarrollo',
        title: 'Desarrollo Web',
        mode: 'single',
        period: 'unico',
        items: [
          { id: 'web-landing', name: 'Landing Page de Conversión', price: 145000 },
          { id: 'web-corporativo', name: 'Sitio Web Corporativo', price: 245000 },
          { id: 'web-ecommerce', name: 'Ecommerce (Shopify o WooCommerce)', price: 550000 },
        ],
      },
      {
        id: 'hosting',
        title: 'Hosting y Mantención',
        mode: 'multi',
        period: 'mensual',
        items: [
          { id: 'hosting-web', name: 'Hosting Web / Landing', price: 5000, yearly: 50000 },
          { id: 'mantencion-web', name: 'Mantención Sitio Web / Landing', price: 25000, yearly: 250000 },
          { id: 'mantencion-ecommerce', name: 'Mantención Ecommerce', price: 60000, yearly: 600000 },
        ],
      },
    ],
  },
  {
    id: 'redes',
    label: 'Redes Sociales',
    title: 'Gestión de Redes Sociales',
    note: 'Enfocado en guion, edición y copywriting. No incluye grabación presencial ni respuesta de mensajes o comentarios.',
    groups: [
      {
        id: 'rrss',
        title: 'Gestión RRSS',
        mode: 'single',
        period: 'mensual',
        items: [
          { id: 'rrss-starter', name: 'Starter', price: 220000, desc: '1 Reel semanal (edición, script y caption multiplataforma IG, FB y TikTok).' },
          { id: 'rrss-growth', name: 'Growth', price: 310000, desc: '1 Reel semanal (IG, FB, TikTok) + 1 Post semanal (edición y caption para IG y FB).' },
          { id: 'rrss-pro', name: 'Pro', price: 440000, desc: '2 Reels semanales (IG, FB, TikTok) + 1 Post semanal (edición y caption para IG y FB).' },
        ],
      },
    ],
  },
  {
    id: 'ia',
    label: 'IA y CRM',
    title: 'IA, Automatizaciones y CRM',
    groups: [
      {
        id: 'agente-setup',
        title: 'Agentes de IA',
        mode: 'multi',
        period: 'unico',
        items: [
          { id: 'agente-config', name: 'Configuración Agente de IA', price: 160000, desc: 'Entrenamiento, flujos de atención y calificación de leads.' },
        ],
      },
      {
        id: 'agente-mantencion',
        title: '',
        mode: 'multi',
        period: 'mensual',
        items: [
          { id: 'agente-soporte', name: 'Mantención Agente de IA', price: 38000, yearly: 380000, desc: 'Ajustes continuos, mejora de respuestas y soporte técnico.' },
        ],
      },
      {
        id: 'automatizaciones',
        title: 'Automatizaciones (RRSS, Nurturing, CRM)',
        mode: 'counter',
        period: 'unico',
        items: [
          { id: 'flujo-1', name: '1 Flujo Automatizado', price: 100000 },
          { id: 'flujo-3', name: 'Pack 3 Flujos Automatizados', price: 245000 },
        ],
      },
      {
        id: 'crm',
        title: 'Implementación de CRM (GHL / Hapee / Whitelabel GHL)',
        mode: 'single',
        period: 'unico',
        items: [
          { id: 'crm-basico', name: 'Setup Básico', price: 315000, desc: 'Pipelines, contactos, calendarios y conexión de canales.' },
          { id: 'crm-full', name: 'Setup Full Funnel', price: 550000, desc: 'Pipelines + embudos + automatizaciones de seguimiento + capacitación.' },
        ],
      },
    ],
  },
];

export const clp = (n: number) => '$' + n.toLocaleString('de-DE');
export const usd = (n: number) => 'US$' + n.toLocaleString('de-DE');
