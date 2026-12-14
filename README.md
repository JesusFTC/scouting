<p align="center">
  <img src="logo.png" width="120" alt="Samurai Code">
</p>

<h1 align="center">Scouting · Samurai Code</h1>

<p align="center">
  App de scouting para FIRST Robotics, hecha para usarse en el evento: rápida de capturar, funciona sin WiFi y todo el equipo ve los mismos datos.
</p>

<p align="center">
  <a href="https://jesusftc.github.io/scouting/"><strong>Abrir la app →</strong></a>
</p>

---

## Temporadas

| Programa | Temporada | Estado |
| --- | --- | --- |
| **FTC** | BIOBUZZ 2026-27 | Lista para usarse |
| **FRC** | 2027 | Se agrega cuando se publique el juego en enero |

La puntuación de BIOBUZZ sigue el *Competition Manual* oficial (versión TU13).

## Qué hace

### Captura de partidos
Un scout sigue a un robot por partido y registra todo con botones grandes, sin usar el teclado:

- **Auto:** LEAVE, PARK, lanzamientos al CELL (anotados y fallados) y HIVE TIPS.
- **Teleop:** lanzamientos, HIVE TIPS, POLLEN y NECTAR en FLOWERS, Bottom NECTAR y elementos al GARDEN.
- **Final:** PARK, TIPS totales de la alianza (para los POLLINATOR RP) y puntaje final.
- **Observaciones:** defensa, nivel del piloto, fouls, si se descompuso y notas.

Mientras captura, la app calcula en vivo los puntos que aportó el robot. Al guardar, el número de partido avanza solo al siguiente.

### Pit scouting
Una ficha por equipo: tren motriz, qué puede hacer (lanzar, FLOWERS, NECTAR, GARDEN), capacidad de carga y su autónomo.

### Análisis por equipo
Una tabla que se puede ordenar con lo que importa para elegir alianza:

- Aporte promedio y máximo
- HIVE TIPS por partido
- Porcentaje de acierto al lanzar
- Elementos en FLOWERS
- Porcentaje de PARK final

Al tocar un equipo ves su historial partido por partido, las notas de los scouts y su ficha de pit.

### Exportar
- **Excel (.xlsx)** con tres hojas: Partidos, Pits y Resumen por equipo.
- **CSV** para pegar en Google Sheets.

## Hecha para el evento

- **Sin internet:** cada partido se guarda primero en el dispositivo. Si se cae el WiFi no se pierde nada, y todo se sube solo cuando vuelve la conexión.
- **En tiempo real:** lo que captura un scout aparece al instante en los dispositivos de los demás.
- **Se instala como app:** en el celular o la tablet, con *Agregar a pantalla de inicio*.
- **Modo claro y oscuro**, según el dispositivo.

## Cómo se calcula el aporte

| Acción | Puntos |
| --- | --- |
| LEAVE (auto) | 3 |
| PARK (auto y final) | 5 cada uno |
| HIVE TIP | 20 |
| POLLEN o NECTAR en FLOWER | 2 |
| Bottom NECTAR | 5 |
| Elemento en el GARDEN | 1 |

Los HIVE TIPS y las FLOWERS son logros de alianza, así que el aporte por robot es una estimación: se le dan los TIPS al robot que los provocó.

## Hecha con

HTML, CSS y JavaScript sin frameworks · [Supabase](https://supabase.com) para la base de datos · [SheetJS](https://sheetjs.com) para Excel · GitHub Pages
