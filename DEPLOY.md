# Publicar `fmhrecruitments.com` en Vercel + GitHub + Namecheap (\$0/mes)

Esta web usa **Next.js 15 + TypeScript + Tailwind CSS v4**, la arquitectura ideal para escalar a futuro (formularios en línea, portal de candidatas, o integrar la API de Yeni en el mismo dominio).

## 1. Subir `fmh-web` a GitHub
1. Crea un repositorio privado o público en https://github.com/new (por ejemplo: `fmh-web`).
2. Desde tu terminal en la carpeta `fmh-web/`:
```bash
cd /Users/miguelmercado/Documents/Michelle/fmh-web
git init
git add .
git commit -m "Initial FMH Recruitments website"
git branch -M main
git remote add origin https://github.com/<TU_USUARIO>/fmh-web.git
git push -u origin main
```

## 2. Desplegar gratis en Vercel
1. Entra a https://vercel.com/new e inicia sesión con tu cuenta de GitHub.
2. Selecciona el repositorio **`fmh-web`** y haz clic en **Deploy** (Vercel detecta Next.js automáticamente, sin configuración extra).
3. En 60 segundos tendrás tu sitio en línea y cada vez que hagas `git push` se actualizará solo.

## 3. Conectar `fmhrecruitments.com` desde Namecheap
1. En tu proyecto de Vercel ve a **Settings › Domains** → agrega **`fmhrecruitments.com`** (Vercel también agrega `www.fmhrecruitments.com` automáticamente).
2. Entra a **Namecheap › Domain List › Manage `fmhrecruitments.com` › Advanced DNS** y agrega estos 2 registros (eliminando cualquier `URL Redirect` o `Parking Page` previo):
   - **A Record** · Host: `@` · Value: `76.76.21.21` · TTL: Automatic
   - **CNAME Record** · Host: `www` · Value: `cname.vercel-dns.com` · TTL: Automatic
3. En 5–15 minutos Vercel emitirá automáticamente el certificado SSL (`https://fmhrecruitments.com`).

## 4. URLs listas para Meta for Developers
Una vez publicado, usa estas URLs en **Meta › App Settings › Basic**:
- **Website:** `https://fmhrecruitments.com`
- **Privacy Policy URL:** `https://fmhrecruitments.com/privacidad`
- **Terms of Service URL:** `https://fmhrecruitments.com/terminos`
