# Reforzando TDD
Proyecto centrado en el aprendizaje y en profundizar en el desarrollo de aplicaciones Full-Stack mediante la metodología TDD (Test Driven Development), apoyándome en herramientas de IA para agilizar el aprendizaje y aplicar buenas prácticas.

## Tecnologías

- Node.js
- Express.js
- Vitest
- Supertest
### Próximamente
- PostgreSQL
- Vite
- React
- Docker

## Cómo ejecutarlo

1. cd api
2. npm install
3. npm run test

## Endpoints

| Método       | Ruta         | Qué hace     |
| ------------ | ------------ | ------------ |
| POST         | /tasks       | CREATE una nueva tarea |
| GET          | /tasks       | READ un array con todas las tareas |
| GET          | /tasks/:id   | READ una sola tarea por su id |
| PUT          | /tasks/:id   | UPDATE una sola tarea por su id |
| DELETE       | /tasks/:id   | DELETE una sola tarea por su id |

## Cómo se ha trabajado

Estas son las reglas que sigo para desarrollar esta aplicación Full-Stack:

- **TDD:** cada funcionalidad nace de un test en rojo. Sigo el ciclo rojo (test que falla) → verde (código mínimo para que pase) → azul (refactorizar con los tests en verde).
- **Conventional Commits:** un commit por ciclo, con mensajes estandarizados (`feat`, `fix`, `refactor`, `test`, `docs`, `chore`), para mantener un historial claro y legible.
- **Buenas prácticas:** tests aislados entre sí, validación en middlewares reutilizables y casos límite cubiertos con tests parametrizados.
- **IA como tutor, no como programador:** uso un agente de IA que revisa mi código, me hace preguntas de entrevista y me da pistas cuando me atasco, pero el código y los tests los escribo yo.

La práctica hace al maestro.

## Estado / Próximos pasos

- [x] **Paso 1:** API en memoria con TDD: `GET /tasks` y `POST /tasks`
- [x] **Paso 2:** `GET`, `PUT` y `DELETE` de `/tasks/:id`, validación y errores (400 / 404)
- [ ] **Paso 3:** PostgreSQL con `pg` en Docker y una base de datos aparte para los tests
- [ ] **Paso 4:** Frontend en React + Vite: lista y formulario conectados a la API
- [ ] **Paso 5:** Rehacer el backend desde cero y cronometrado (objetivo: ~90 min)
- [ ] **Paso 6:** Simulacro de prueba técnica con enunciado y tiempo límite


