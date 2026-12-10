# Changelog

## [1.5.1]

### Correcciones

- El nivel de Perfil ya no es fijo («Nivel 5»): ahora se calcula con el progreso real del usuario, igual que en Inicio, y ambas pantallas muestran el mismo nivel.
- El botón «Probar 7 días gratis» de Suscripción ahora lleva a Inicio.
- El icono de racha del encabezado ahora es el fuego, igual que en Inicio, en lugar de la gota.

## [1.5.0]

### Mejoras

- Se agregó el modo oscuro con una paleta verde oliva sobre fondo oscuro (fondo, tarjetas, campos, botones, respuestas correctas e incorrectas y barra de navegación). Se activa y desactiva desde Configuración → Preferencias con el switch «Modo oscuro», que reemplaza a «Sonidos»; la elección se guarda en el dispositivo y, mientras no se cambie, la app sigue el modo del celular. Los colores de ambos modos viven en `colors.ts` y los estilos se calculan con el tema activo. ([Issue #35](https://github.com/leandro-hub76/Dsign/issues/35))

## [1.4.0] 

### Mejoras

- Accesibilidad: todos los elementos tocables tienen etiqueta y rol para el lector de pantalla (incluida la barra de pestañas), el progreso y las vidas del quiz se anuncian en voz alta, los botones miden al menos 48 dp, ningún texto baja de 12 y los diseños con alturas fijas se adaptan a la letra grande del celular. ([Issue #37](https://github.com/leandro-hub76/Dsign/issues/37))

## [1.3.0]

### Mejoras

- Se agregó un recorrido de bienvenida de 3 pantallas (lecciones, racha y corazones) con indicador de progreso y botón «Saltar». Aparece solo la primera vez que se abre la app; Login y registro no cambian. ([Issue #49](https://github.com/leandro-hub76/Dsign/issues/49))

## [1.2.0] 

### Mejoras

- Se conectó la pantalla «Mi progreso»: ahora se abre desde Perfil y desde cada curso de «En curso» en Inicio, con botón para volver y un mensaje cuando todavía no hay lecciones. ([Issue #42](https://github.com/leandro-hub76/Dsign/issues/42))

## [1.1.4] 

### Correcciones

- La tarjeta «Continuar lección» de Inicio ya no anuncia una lección que no existe: muestra y abre la lección real (Teoría del color). El botón dice «Empezar lección» al inicio y «Practicar de nuevo» después. ([Issue #40](https://github.com/leandro-hub76/Dsign/issues/40))

## [1.1.3] 

### Correcciones

- Inicio muestra el progreso real del usuario (racha, XP, nivel, actividad semanal y cursos en curso) calculado con sus resultados guardados, en lugar de valores fijos. La racha de Inicio y la del encabezado ahora coinciden, y un usuario nuevo ve todo en cero. ([Issue #46](https://github.com/leandro-hub76/Dsign/issues/46))


## [1.1.2] 

### Mejoras visuales

- Se rediseñó la barra de navegación para mejorar su visibilidad y alinearla con la paleta de Dsign: fondo verde, iconos blancos y un contenedor blanco redondeado para la pestaña seleccionada. Se aumentó el tamaño del área de los iconos. ([Issue #24](https://github.com/leandro-hub76/Dsign/issues/24))
- Se mejoró el contraste de los botones de llamada a la acción (CTA), con fondo y borde del color principal, texto blanco y estados de interacción más notorios. ([Issue #25](https://github.com/leandro-hub76/Dsign/issues/25))
- Se ajustó la presentación de las tarjetas de estadísticas y de actividad semanal para mejorar la jerarquía visual y la lectura de la información.

## [1.1.1] 

### Cambios

- Se mejoró la pantalla de Configuración: se añadieron vistas para las opciones, navegación entre apartados y avisos de «Próximamente» para las funciones que todavía no están disponibles. ([Issue #27](https://github.com/leandro-hub76/Dsign/issues/27))
- Se simplificó el encabezado para mostrar únicamente el logo de Dsign, evitando repetir el nombre de la aplicación. ([Issue #26](https://github.com/leandro-hub76/Dsign/issues/26))

## [1.0.1]

### Correcciones

- Se corrigió el icono de Profile en la barra de pestañas. (Enlace al issue pendiente de proporcionar.)
