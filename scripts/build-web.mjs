// Tashqi CDN larni lokal fayllarga aylantiradi: www/vendor/ va www/tailwind.css
// Ishga tushirish: npm run build:web
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nm = (p) => join(root, 'node_modules', p);
const vendor = join(root, 'www', 'vendor');

mkdirSync(join(vendor, 'fonts'), { recursive: true });

// 0) config.js — rejim: `online` (Kahoot tarmoq orqali) yoki `local` (faqat shu qurilmada)
const mode = process.argv.includes('--local') ? 'local' : 'online';
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://lkrjuwajiktnoakovyrl.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'sb_publishable_UKpqyIbKwT6t4TXj8fTvuQ_H2i9iKil';
writeFileSync(join(root, 'www', 'config.js'),
  `window.ELECTROLAB_CONFIG = ${JSON.stringify({
    MODE: mode,
    ONLINE_KAHOOT: mode === 'online',
    SUPABASE_URL: mode === 'online' ? SUPABASE_URL : '',
    SUPABASE_ANON_KEY: mode === 'online' ? SUPABASE_ANON_KEY : '',
  }, null, 2)};\n`);

// 1) Tailwind -> statik CSS (JIT skript o'rniga)
const tw = nm('tailwindcss/lib/cli.js');
execFileSync(process.execPath, [
  tw, '-c', join(root, 'tailwind.config.js'),
  '-i', join(root, 'src', 'tailwind.input.css'),
  '-o', join(root, 'www', 'tailwind.css'), '--minify',
], { stdio: 'inherit', cwd: root });

// 2) Font Awesome
// all.min.css "../webfonts/" yo'lini ishlatadi, shuning uchun css/ va webfonts/ yonma-yon turadi
mkdirSync(join(vendor, 'fa', 'css'), { recursive: true });
cpSync(nm('@fortawesome/fontawesome-free/css/all.min.css'), join(vendor, 'fa', 'css', 'all.min.css'));
cpSync(nm('@fortawesome/fontawesome-free/webfonts'), join(vendor, 'fa', 'webfonts'), { recursive: true });

// 3) Shriftlar (Inter, JetBrains Mono) — latin + latin-ext (o', g' belgilari uchun)
const ranges = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
};
const fams = [
  ['Inter', '@fontsource/inter', 'inter', [400, 500, 600, 700, 800, 900]],
  ['JetBrains Mono', '@fontsource/jetbrains-mono', 'jetbrains-mono', [500, 600, 700, 800]],
];
let css = '';
for (const [name, pkg, slug, weights] of fams) {
  for (const w of weights) for (const sub of Object.keys(ranges)) {
    const file = `${slug}-${sub}-${w}-normal.woff2`;
    const src = nm(`${pkg}/files/${file}`);
    if (!existsSync(src)) continue;
    cpSync(src, join(vendor, 'fonts', file));
    css += `@font-face{font-family:'${name}';font-style:normal;font-display:swap;font-weight:${w};src:url(fonts/${file}) format('woff2');unicode-range:${ranges[sub]}}\n`;
  }
}
writeFileSync(join(vendor, 'fonts.css'), css);
console.log('OK: www/vendor va www/tailwind.css tayyor');
