# TecnoKids Platform 💻

Plataforma de computación para niños de 6 a 12 años.

## Cómo ejecutar localmente

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Cuentas de demo

| Rol | Usuario | PIN/Contraseña |
|-----|---------|----------------|
| Alumno (Sofía) | sofia | 1234 |
| Alumno (Diego) | diego | 5678 |
| Instructor | instructor | tecnokids2025 |

## Despliegue en Vercel

1. Sube este proyecto a GitHub
2. Ve a vercel.com → Import project
3. Selecciona el repositorio
4. Vercel detecta Next.js automáticamente → Deploy

## Despliegue en Netlify (estático)

```bash
npm run build
```
Sube la carpeta `out/` a Netlify Drop (drag & drop en netlify.com/drop)

## Páginas

- `/` — Login para alumnos e instructor
- `/alumno` — Dashboard del alumno (progreso + certificados)
- `/clase` — Aula virtual (video Jitsi + misión del día)
- `/instructor` — Panel del instructor (todos los grupos)

## Próximos pasos para producción

1. Conectar Supabase para datos reales
2. Autenticación real con Supabase Auth
3. Sistema de certificados PDF automáticos
4. Notificaciones WhatsApp a padres
