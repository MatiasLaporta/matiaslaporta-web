// Copia la compilación de Entre Canchas a public/entrecanchas/, reescribiendo las rutas raíz.
// Uso (desde la raíz de este repo, después de `npm run build` en el proyecto de la app):
//   node scripts/publicar-entrecanchas.mjs ["ruta/a/app/dist"]
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(process.argv[2] ?? join(repo, '..', 'ML - Proyectos', 'Entre Canchas', 'app', 'dist'));
const out = join(repo, 'public', 'entrecanchas');
const BASE = '/entrecanchas/';

if (!existsSync(join(src, 'index.html'))) throw new Error(`No hay compilación en ${src}`);

// Solo rutas conocidas de la app, para no tocar cadenas internas de las librerías.
const ROUTES = /(["'`(])\/(_astro|canjes|club|entrecanchas|historial|inicio|perfil|reservar|totem|icon\.svg|manifest\.webmanifest|sw\.js)(?=[/"'`?#)])/g;
// La raíz "/" a secas solo en los contextos donde es un enlace.
const ROOT = /(href=|href:|path:|location\.assign\(|location\.replace\(|"scope":\s*)(["'`])\/\2/g;
const TEXT = new Set(['.html', '.js', '.css', '.json', '.webmanifest', '.svg']);

rmSync(out, { recursive: true, force: true });
for (const e of readdirSync(src, { recursive: true, withFileTypes: true })) {
  if (!e.isFile() || e.name === 'CNAME') continue;
  const from = join(e.parentPath, e.name);
  const to = join(out, relative(src, from));
  mkdirSync(dirname(to), { recursive: true });
  let data = readFileSync(from);
  if (TEXT.has(extname(e.name))) {
    let text = data.toString('utf8').replace(ROUTES, `$1${BASE}$2`).replace(ROOT, `$1$2${BASE}$2`);
    if (e.name === 'sw.js') text = text.replaceAll("'/'", `'${BASE}'`);
    data = text;
  }
  writeFileSync(to, data);
}
console.log(`Publicado en ${relative(repo, out)}`);
