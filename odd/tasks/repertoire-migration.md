# Repertoire Migration (Hexagonal)

Branch: main
Delivery: inline (una sola unidad cohesiva, sin paralelismo)
Test runner: jest (unit) + nest build (types)

## Specs
S1: Mover los enums `LiturgicalCategory` y `LiturgicalSeason` al Shared Kernel (`src/shared/domain/constants`), conservando los valores exactos.
S2: Consolidar `MUSICAL_KEYS` en el Value Object de dominio y eliminar el duplicado de `common/constants/musical-keys.constant.ts`.
S3: Agregar `category` y `liturgicalSeason` al agregado `Song` del dominio (invariante: arrays no vacíos y valores válidos), con métodos `changeCategory`/`changeLiturgicalSeason`.
S4: Definir el puerto de salida `SongRepository` (clase abstracta) en `domain/repositories`.
S5: Implementar casos de uso (create, find all, find by id, update, remove) en `application/use-cases`.
S6: Implementar el adaptador de persistencia TypeORM (`SongEntity`, `SongMapper`, `TypeOrmSongRepository`) en `infrastructure/persistence`.
S7: Implementar el adaptador HTTP (`/songs` con los mismos endpoints y DTOs con validación + OpenAPI con payload JSON) en `infrastructure/http`.
S8: Cablear `RepertoireModule` en `app.module.ts` y retirar el módulo legacy `songs/`.
S9: Actualizar `liturgy-programs` y `seed.ts` a las nuevas rutas (`SongEntity` y enums del Shared Kernel).
S10: Eliminar código legacy: `src/songs/` y `src/common/constants/`.
S11: Preservar el contrato HTTP existente (rutas y payloads) sin cambios de comportamiento.

## Tasks
T1 (S1,S2) — Shared Kernel enums + consolidar MUSICAL_KEYS — DONE (inline)
T2 (S3,S4) — Extender dominio Song + puerto SongRepository — DONE (inline)
T3 (S5) — Casos de uso — DONE (inline)
T4 (S6,S7,S8) — Infraestructura + módulo + wiring en app.module — DONE (inline)
T5 (S9,S10) — Actualizar consumidores + retirar legacy — DONE (inline)
T6 (S11) — Verificación (build, tests, lint) — DONE (inline) — build OK, 36 tests OK, lint OK

## Log
L1: 2026-12-30 — "acomoda lo que faltó por migrar"
L2: 2026-12-30 — Migración completada. Repertoire quedó hexagonal de extremo a extremo (domain → application → infrastructure), enums movidos al Shared Kernel, legacy `songs/` y `common/constants/` eliminados. Verificación: `nest build` OK, 36 tests verdes, `eslint --fix` limpio. Pendiente: commit (decisión del usuario).

