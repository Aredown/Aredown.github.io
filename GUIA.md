# Cómo agregar una página a la sala

Solo se toca **un archivo** (`contenido.js`) y se agregan imágenes. La sala hace sola el lugar, la placa, la luz y la lista.

## 1. Toma dos capturas de la página
- Computadora: 1600 × 1000
- Teléfono: 780 × 1688

Guárdalas en `img/capturas/`, por ejemplo `mi-pagina-pc.webp` y `mi-pagina-tel.webp`.
Si todavía no tienes capturas, sáltate este paso: la maqueta se llena con un paisaje de papel.

## 2. Copia este bloque en `contenido.js`
Pégalo antes de la pieza `proximamente`:

```js
{
  id: 'mi-pagina',            // corto, sin espacios ni acentos
  titulo: 'Mi página',
  linea: 'Una frase que la explique.',
  estado: 'publica',          // publica, privada, proceso o montaje
  link: 'https://…',          // solo si es pública
  maqueta: 'generica',
  color: '#2f7f8f',           // el color de tu página
  mueble: 'pedestal',         // pedestal o mesa
  que: 'Qué es.',
  paraQuien: 'Para quién es.',
  especial: ['Una cosa especial.', 'Otra.'],
  capturas: { pc: 'img/capturas/mi-pagina-pc.webp', tel: 'img/capturas/mi-pagina-tel.webp' },
},
```

Lo que dejes vacío (`''`) aparece como "Por definir".

### Si la página tiene personajes o dibujos de otra persona
Pide permiso por escrito a quien es dueño **y** a quien lo dibujó. Luego agrega:

```js
creditos: [{ que: 'Ilustración', de: 'Nombre', link: 'https://…' }],
```

## 3. Pon la foto para la lista
Guarda una imagen de la maqueta (800 × 600) en `img/maquetas/mi-pagina.webp`. Se usa en "Ver lista" y en equipos sin 3D.
Si no la pones, sale la foto de una caja cerrada.

## Quitar o cambiar el orden
Borra el bloque o muévelo de lugar. El orden del archivo es el orden de la sala.

## Hacer una maqueta propia
Crea `maquetas/mi-pagina.js` y pon `maqueta: 'mi-pagina'`. Usa `maquetas/generica.js` como ejemplo: las piezas (cajas, letras, personas, pantallas, maderas) ya están en `js/taller.js`. No hace falta tocar las otras maquetas.

## Tus datos
Al inicio de `contenido.js` están tu nombre, qué haces, tu contacto y si aceptas encargos.
