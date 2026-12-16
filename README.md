# ElectroLab UZ — Touch Mobile CAD

Elektron sxemalar CAD (94 detal, 8 shablon, GOST/IEC) va Kahoot uslubidagi test tizimi.
Ilova **oflayn** ishlaydi (Tailwind, shriftlar va ikonkalar lokal). Faqat Kahoot onlayn qismi tarmoq talab qiladi.

## Ikki rejim

| Rejim | Buyruq | Kahoot |
|---|---|---|
| **Tarmoqli** (standart) | `npm run build:web` | Testlar va reyting Supabase orqali umumiy. Tarmoq yo'q bo'lsa avtomatik lokalga o'tadi |
| **Lokal** | `npm run build:local` | Hech qanday so'rov yuborilmaydi, hammasi faqat shu qurilmada |

## GitHub ga joylash

1. GitHub da yangi repository oching va bu papkani push qiling (`main` branch).
2. **Settings → Pages → Source: GitHub Actions** ni tanlang. Har push da sayt avtomatik joylanadi
   (`https://<foydalanuvchi>.github.io/<repo>/`).
3. **Actions → Build Android APK** ishlaydi va ikki APK yig'adi: `ElectroLab-UZ-online.apk` va
   `ElectroLab-UZ-local.apk` (Actions → run → Artifacts). `v1.0.0` kabi tag qo'ysangiz, APK lar Releases ga biriktiriladi.

## Kompyuterda ishga tushirish

```bash
npm install
npm run build:web      # yoki build:local
npm run serve          # http://localhost:8080
```

## Android APK (o'zingiz yig'ish)

JDK 21 va Android SDK kerak.

```bash
npm install
npm run build:web
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

APK: `android/app/build/outputs/apk/debug/app-debug.apk`

## Kahoot sozlamalari

Supabase manzili va kaliti `scripts/build-web.mjs` da standart qilib berilgan. O'zingizning
serveringizni ishlatish uchun build paytida `SUPABASE_URL` va `SUPABASE_ANON_KEY` muhit o'zgaruvchilarini bering
(GitHub da: Settings → Secrets and variables → Actions → Variables, va workflow ga `env:` qo'shing).
Kerakli jadvallar: `kahoot_quizzes` (pin unique, title, questions) va `kahoot_scores`.
