# Scouting FRC y FTC

App web de scouting para FIRST Robotics, con dos secciones:

- **FTC – BIOBUZZ 2026-27**: captura de partidos por robot (auto, teleop, final y observaciones), fichas de pits, tabla de equipos con promedios y aporte estimado, y exportación a Excel.
- **FRC – 2027**: lista para agregar el juego cuando se publique el manual en enero.

Los puntos siguen el *Competition Manual* de BIOBUZZ, versión TU13 (tabla 10-2).

## Cómo funciona

- Es una página estática: se publica gratis en **GitHub Pages**.
- Los datos se guardan primero en cada dispositivo, así que **funciona sin internet** en los eventos.
- Cuando hay internet, se sincronizan con una base de datos **Supabase** (Postgres), y todos los scouts ven lo mismo en tiempo real.
- Se puede **instalar** en el celular o tablet como una app (Agregar a pantalla de inicio).
- Si no configuras Supabase, la app funciona igual, pero cada dispositivo guarda solo lo suyo. Para juntar datos, usa el código de transferencia de la pestaña Datos.

## 1. Crear la base de datos (Supabase, gratis)

1. Crea una cuenta en <https://supabase.com> y un proyecto nuevo.
2. Abre **SQL Editor → New query**, pega el contenido de [`supabase.sql`](supabase.sql) y pulsa **Run**.
3. Ve a **Project Settings → API** y copia:
   - **Project URL**
   - **anon public key**
4. Pégalos en [`config.js`](config.js):

   ```js
   window.SCOUT_CONFIG = {
     supabaseUrl: 'https://TU-PROYECTO.supabase.co',
     supabaseKey: 'TU-ANON-KEY'
   };
   ```

> La *anon key* está hecha para ir en páginas públicas. **Nunca** pongas la *service_role key* en este repositorio.
> Con las reglas de `supabase.sql`, cualquiera que tenga el link de la app puede leer y escribir registros de scouting. No guardes datos privados.

## 2. Publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `scouting`) y sube estos archivos.
2. En el repositorio: **Settings → Pages → Build and deployment**.
   - *Source*: **Deploy from a branch**
   - *Branch*: **main** y carpeta **/ (root)**
3. En un par de minutos la app queda en `https://TU-USUARIO.github.io/scouting/`.

Desde la terminal, dentro de esta carpeta:

```powershell
git remote add origin https://github.com/TU-USUARIO/scouting.git
git push -u origin main
```

## 3. Usarla en el evento

1. Cada scout abre el link **una vez con internet**, para que la app quede guardada en su dispositivo.
2. En el celular: menú del navegador → **Agregar a pantalla de inicio**.
3. En el evento, aunque no haya WiFi, la app abre y guarda los partidos. Cuando vuelve el internet, se suben solos.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La app completa |
| `config.js` | URL y clave de Supabase |
| `supabase.sql` | Tablas y permisos de la base de datos |
| `sw.js` | Hace que la app abra sin internet |
| `manifest.webmanifest`, `icon*.png`, `icon.svg` | Instalación como app |
| `vendor/` | Librerías: Supabase (v2.119.2) y SheetJS para Excel (v0.18.5) |

## Cuando cambies la app

Sube el número de `CACHE` en `sw.js` (por ejemplo `scouting-v2`) para que los dispositivos descarguen la nueva versión.
