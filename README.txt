INVITACIÓN DE BODA — LEIDY & CÉSAR

ARCHIVOS
- index.html: estructura de la invitación.
- styles.css: diseño, colores, tipografías y detalles visuales.
- script.js: datos de la boda, invitados integrados desde el CSV, personalización del HTML y confirmación por WhatsApp.
- enlaces_invitados.csv: lista de invitados, cupos, identificadores y enlaces (fuente para actualizar script.js).

PERSONALIZAR LOS DATOS GENERALES
Abre script.js y edita el objeto WEDDING:
- dateISO: fecha y hora en formato AAAA-MM-DDTHH:MM.
- dateText / timeText: textos de fecha y hora.
- ceremony / reception: lugar, dirección, hora y enlace de Google Maps.
- dressCode / dressNote: vestuario e indicaciones.
- whatsapp: número colombiano con 57 y diez dígitos, sin +, espacios ni guiones.

PERSONALIZAR CADA INVITADO
La lista de invitados está integrada dentro de script.js en la constante GUESTS_CSV,
con el contenido de enlaces_invitados.csv y estas columnas:
Invitado,Cupos,Identificador,Enlace

Si editas enlaces_invitados.csv, copia su contenido actualizado y reemplaza todo
el texto que está entre los acentos graves (`) de GUESTS_CSV en script.js.

Agrega o edita un registro por persona, pareja o familia:
- Invitado: nombre que aparecerá en la invitación.
- Cupos: máximo de personas autorizadas para esa invitación.
- Identificador: clave que irá en el enlace (por ejemplo, "familia-lopez").
- Enlace: columna opcional para compartir el enlace ya armado.

El identificador debe ir en minúsculas, sin espacios ni tildes. Usa guiones para separar palabras y procura que sea único.

ENLACES PERSONALIZADOS
Cuando publiques el sitio, comparte la misma dirección con un parámetro diferente para cada invitado:
https://tusitio.com/?invitado=juan-perez
https://tusitio.com/?invitado=maria-gomez

El invitado verá su nombre y los cupos reservados en el texto:
"{invitado} HEMOS RESERVADO {cupos} CUPO(S) PARA TI"
También verá su nombre en el saludo de confirmación.

Si se abre el sitio sin el parámetro invitado, se mostrará una invitación general de 2 cupos. Si el parámetro no existe en GUESTS_CSV, no se permitirá enviar la confirmación.

PUBLICAR
Descomprime el ZIP y sube index.html, styles.css, script.js y todas las imágenes .webp a un hosting estático, por ejemplo GitHub Pages o Netlify. Los invitados ya están integrados en script.js, por lo que la invitación funciona abriendo index.html directamente o publicándola en cualquier hosting estático.

IMPORTANTE SOBRE LAS CONFIRMACIONES
El formulario abre WhatsApp con el mensaje preparado; el invitado todavía debe pulsar Enviar. Esta versión no guarda automáticamente respuestas ni valida los cupos en un servidor. La restricción de cupos se aplica en el navegador, por lo que no debe considerarse un control de seguridad. Para administrar confirmaciones, bloquear cambios de cupos y llevar un registro centralizado, habría que conectar una base de datos o un servicio de formularios.

DISEÑO
Se conservó la estética azul elegante y se añadieron espacios para mostrar el nombre del invitado en la portada y dentro de la invitación.
