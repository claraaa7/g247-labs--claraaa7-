## Laboratorio 10 — ¿Por qué la dependencia del efecto es `[id]` y no `[]`?

Clara López y Blanca Abreu (trabajo en pareja)



En `UserDetail`, el `useEffect` que pide el usuario depende de `id`, el
parámetro de la ruta `/users/:id`. Al navegar de `/users/1` a `/users/2`,
React Router no desmonta el componente: lo reutiliza y solo cambia el valor
de `id`. Con `[id]`, React detecta ese cambio, vuelve a ejecutar el efecto
y se pide el usuario correcto. Con `[]`, el efecto se ejecutaría solo en el
primer montaje, así que al cambiar de identificador la pantalla seguiría
mostrando los datos del primer usuario (datos obsoletos) aunque la URL
indicara otro. Además, la función de limpieza evita que una respuesta
antigua sobrescriba el estado de una petición más reciente.