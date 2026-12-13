// Catálogo de /planes. Única fuente de precios: la usan tanto el HTML como la calculadora.
// Todos los valores en CLP brutos; `pauta` es la inversión publicitaria mínima en USD.

export interface Item {
  id: string;
  name: string;
  desc?: string;
  /** Precio mensual o de pago único, según `period` del grupo. */
  price: number;
  /** Si existe, el ítem permite elegir cobro Mensual (price) o Anual (yearly). */
  yearly?: number;
  pauta?: number;
  /** Sobrescribe el cobro del grupo (p. ej. un ítem mensual dentro de un grupo de pagos únicos). */
  period?: 'mensual' | 'unico';
  /** Sobrescribe el modo del grupo: cantidad +/-. */
  counter?: boolean;
  /** Texto bajo el precio de un contador (por defecto "Pago único"). */
  unitLabel?: string;
  /** Ítems incompatibles: si uno está elegido, este se desactiva (y viceversa, declarado en ambos). */
  conflicts?: string[];
}

export interface Group {
  id: string;
  title: string;
  /** single: máximo 1 · multi: activar/desactivar · counter: cantidad +/- */
  mode: 'single' | 'multi' | 'counter';
  period: 'mensual' | 'unico';
  /** Nota visible bajo el título del grupo. */
  note?: string;
  /** Texto que antecede al nombre del plan en el resumen (por defecto, el título del grupo). */
  prefix?: string;
  /** El nombre del ítem ya se entiende solo: no se antepone el título del grupo. */
  bare?: boolean;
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
          { id: 'google-grow', name: 'Growth', price: 220000, pauta: 300, desc: '1 Search + 1 Demand Gen (Display + YouTube).' },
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
          { id: 'meta-starter', name: 'Starter', price: 120000, pauta: 100, desc: '1 campaña.' },
          { id: 'meta-growth', name: 'Growth', price: 200000, pauta: 300, desc: '1 campaña + 1 remarketing.' },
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
          { id: 'tiktok-basic', name: 'Basic', price: 180000, pauta: 600, desc: '1 campaña.' },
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
          { id: 'edicion-estaticas', name: 'Pack 4 Piezas Estáticas / Carruseles', price: 75000, desc: 'Adaptación y diseño sobre material base.' },
          { id: 'edicion-videos', name: 'Pack 4 Videos Cortos / Ads', price: 130000, desc: 'Edición dinámica, cortes y subtítulos sobre material grabado por el cliente.' },
        ],
      },
    ],
  },
  {
    id: 'web',
    label: 'Ecommerce y Web',
    title: 'Ecommerce y Web',
    groups: [
      {
        id: 'desarrollo',
        title: 'Desarrollo Web',
        bare: true,
        mode: 'single',
        period: 'unico',
        items: [
          { id: 'web-landing', name: 'Landing Page de Conversión', price: 150000, conflicts: ['mantencion-ecommerce'] },
          { id: 'web-corporativo', name: 'Sitio Web Corporativo', price: 320000, conflicts: ['mantencion-ecommerce'] },
          { id: 'web-ecommerce', name: 'Ecommerce (Shopify o WooCommerce)', price: 550000, desc: 'Máximo 25 SKU. Para cantidades superiores, se cotizan según volumen.', conflicts: ['hosting-web', 'mantencion-web'] },
        ],
      },
      {
        id: 'hosting',
        title: 'Hosting y Mantención',
        mode: 'multi',
        period: 'mensual',
        items: [
          { id: 'hosting-web', name: 'Hosting Web / Landing', price: 5000, yearly: 50000, conflicts: ['mantencion-web', 'mantencion-ecommerce', 'web-ecommerce'] },
          { id: 'mantencion-web', name: 'Mantención Sitio Web / Landing', price: 25000, yearly: 250000, desc: 'Incluye hosting.', conflicts: ['hosting-web', 'mantencion-ecommerce', 'web-ecommerce'] },
          { id: 'mantencion-ecommerce', name: 'Mantención Ecommerce', price: 60000, yearly: 600000, conflicts: ['hosting-web', 'mantencion-web', 'web-landing', 'web-corporativo'] },
        ],
      },
      {
        id: 'seo',
        title: 'Posicionamiento Orgánico e IA: SEO + AEO/GEO/LLMO',
        bare: true,
        mode: 'single',
        period: 'unico',
        items: [
          { id: 'seo-analisis', name: 'Análisis SEO y AEO/GEO/LLMO', price: 150000, desc: 'Auditoría técnica web, arquitectura de contenidos, datos estructurados (Schema), citabilidad en IA (ChatGPT, Gemini, Perplexity) y hoja de ruta priorizada.' },
          { id: 'seo-correccion', name: 'Análisis y Corrección SEO y AEO/GEO/LLMO', price: 300000, desc: 'Diagnóstico completo + implementación directa en el sitio (metadatos, Schema JSON-LD, llms.txt, velocidad, enlazado interno y optimización on-page).' },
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
      {
        id: 'linkedin',
        title: 'Crecimiento en LinkedIn',
        mode: 'single',
        period: 'mensual',
        items: [
          { id: 'linkedin-starter', name: 'Starter', price: 160000, desc: '1 perfil (personal o empresa), 2 publicaciones semanales (8/mes: texto o imagen simple).' },
          { id: 'linkedin-growth', name: 'Growth', price: 290000, desc: '2 perfiles (1 personal + 1 empresa), 2 publicaciones semanales c/u (16/mes: texto/imagen simple y máx. 1 carrusel o PDF semanal por perfil).' },
          { id: 'linkedin-pro', name: 'Pro', price: 420000, desc: '2 perfiles (1 personal + 1 empresa), 3 publicaciones semanales c/u (24/mes: texto/imagen, máx. 1 carrusel/PDF semanal y máx. 1 video corto semanal editado sobre material del cliente).' },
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
          { id: 'agente-config', name: 'Configuración Agente de IA', price: 160000, desc: 'Un solo agente de IA: entrenamiento, flujos de atención y calificación de leads. Incluye un mes de observación, soporte y ajustes.' },
        ],
      },
      {
        id: 'agente-mantencion',
        title: '',
        mode: 'multi',
        period: 'mensual',
        items: [
          { id: 'agente-soporte', name: 'Mantención Agente de IA', price: 40000, yearly: 400000, desc: 'Ajustes continuos, mejora de respuestas y soporte técnico.' },
        ],
      },
      {
        id: 'automatizaciones',
        title: 'Automatizaciones (RRSS, Nurturing, CRM)',
        mode: 'counter',
        period: 'unico',
        items: [
          { id: 'flujo-1', name: '1 Flujo Automatizado', price: 100000 },
          { id: 'flujo-3', name: 'Pack 3 Flujos Automatizados', price: 250000 },
        ],
      },
      {
        id: 'crm',
        title: 'Implementación de CRM (GHL / Hapee / Whitelabel GHL)',
        prefix: 'CRM',
        mode: 'single',
        period: 'unico',
        items: [
          { id: 'crm-basico', name: 'Setup Básico', price: 320000, desc: 'Pipelines, contactos, calendarios y conexión de canales.' },
          { id: 'crm-full', name: 'Setup Full Funnel', price: 550000, desc: 'Pipelines + embudos + automatizaciones de seguimiento + capacitación.' },
        ],
      },
    ],
  },
  {
    id: 'estrategia',
    label: 'Estrategia',
    title: 'Estrategia e Inteligencia Competitiva',
    groups: [
      {
        id: 'radiografia',
        title: 'Diagnóstico Rápido de Competencia',
        bare: true,
        mode: 'multi',
        period: 'unico',
        items: [
          { id: 'radiografia-express', name: 'Radiografía Express de Competencia (hasta 10 competidores)', price: 150000, desc: 'Informe ejecutivo en PDF (1 a 3 páginas) entregado a los 30 días tras un ciclo de observación. Incluye posicionamiento web actual, ofertas principales, actividad visible en bibliotecas públicas de Ads y oportunidades accionables de corto plazo.' },
        ],
      },
      {
        id: 'inteligencia',
        title: 'Inteligencia Competitiva Mensual (Versión Premium por Categoría)',
        note: 'Informes mensuales profundos y detallados (máx. 5 competidores por categoría) respaldados por software especializado de espionaje publicitario y SEO/GEO.',
        bare: true,
        mode: 'multi',
        period: 'mensual',
        items: [
          { id: 'intel-rrss', name: 'Monitoreo Redes Sociales (Orgánico)', price: 320000, desc: 'Informe mensual completo de benchmarking: engagement real, formatos ganadores, horarios, pilares de contenido y evolución.' },
          { id: 'intel-meta', name: 'Monitoreo Meta Ads (IG / FB)', price: 340000, desc: 'Reporte profundo de creativos ganadores, tiempo de actividad de anuncios, desglose de hooks, copies y embudos.' },
          { id: 'intel-linkedin', name: 'Monitoreo LinkedIn Ads', price: 340000, desc: 'Inteligencia B2B mensual: formatos patrocinados, ofertas de generación de demanda y cambios de posicionamiento corporativo.' },
          { id: 'intel-tiktok', name: 'Monitoreo TikTok Ads', price: 380000, desc: 'Detección de anuncios escalando, métricas estimadas de rendimiento, audios/hooks virales y productos/ofertas en tendencia.' },
          { id: 'intel-google', name: 'Monitoreo Google Ads', price: 380000, desc: 'Palabras clave pujadas, variaciones de anuncios de búsqueda/shopping, landing pages de destino y estimación de actividad.' },
          { id: 'intel-web', name: 'Monitoreo Web (SEO, AEO, GEO, LLMO)', price: 400000, desc: 'Informe técnico completo: evolución de tráfico orgánico, keywords ganadas/perdidas, backlinks, brechas de contenido y citabilidad en motores de IA.' },
        ],
      },
      {
        id: 'consultoria',
        title: 'Planes Estratégicos y Consultoría',
        bare: true,
        mode: 'multi',
        period: 'unico',
        items: [
          { id: 'grilla-mensual', name: 'Grilla Mensual para 1 Red Social', price: 100000, period: 'mensual', desc: 'Calendario de 30 días con ideas, estructura de contenido, hooks y copies listos para ejecutar.' },
          { id: 'estrategia-linkedin', name: 'Estrategia de Prospección por LinkedIn', price: 300000, desc: 'Optimización de perfil (checklist), definición de ICP, filtros de búsqueda, secuencia de mensajes en frío y guion de cierre.' },
          { id: 'blueprint-ads', name: 'Estrategia para Ads (Paid Media Blueprint)', price: 250000, desc: 'Diagnóstico de canales ideales, qué productos/ofertas promocionar, estructura de embudo y presupuesto mínimo según retorno esperado.' },
          { id: 'consultoria-1a1', name: 'Consultoría 1 a 1', price: 75000, counter: true, unitLabel: 'por sesión de 45 minutos', desc: 'Marketing, comunicaciones y automatizaciones: diagnóstico, destrabe técnico/comercial o revisión de arquitectura + grabación de la reunión.' },
        ],
      },
    ],
  },
];

export const periodOf = (i: Item, g: Group) => i.period ?? g.period;
export const isCounter = (i: Item, g: Group) => i.counter ?? g.mode === 'counter';

export const clp = (n: number) => '$' + n.toLocaleString('de-DE');
export const usd = (n: number) => 'US$' + n.toLocaleString('de-DE');
