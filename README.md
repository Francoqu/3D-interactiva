# Escena 3D Interactiva con Three.js

Este proyecto construye una escena 3D para web usando Three.js, con una composición tipo “tótem/escultura” formada por múltiples geometrías (cilindro, esfera, toroide y un cubo satélite) organizadas espacialmente para generar una estructura coherente. La cámara es PerspectiveCamera con un FOV ajustado (no se usa el valor por defecto) y se posiciona en el eje Z para visualizar el conjunto.

Para dar volumen real a los objetos se emplean materiales que reaccionan a la luz: MeshStandardMaterial (metal/roughness) y MeshPhongMaterial (brillos especulares). La iluminación es mixta: una AmbientLight suave para evitar oscuridad total, una DirectionalLight para iluminación principal y sombras, y una PointLight para acentos y brillos adicionales. La animación se implementa con requestAnimationFrame, rotando la estructura en X/Y y aplicando velocidades distintas a ciertos elementos para un movimiento continuo y fluido.

## Cómo ejecutar
Solo abre `index.html` en el navegador.
