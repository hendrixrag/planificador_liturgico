# Planning Migration (Hexagonal)

Branch: main
Delivery: inline (una unidad cohesiva)
Test runner: jest (unit) + nest build (types)

## Specs
S1: Crear el contexto `planning` con capas domain / application / infrastructure.
S2: Modelar `MassDate` como Value Object (valida YYYY-MM-DD).
S3: Modelar `LiturgyProgram` como agregado con lista ordenada de `LiturgyProgramSong` (songId + category).
S4: Mover la invariante de ORDEN litúrgico (`validateLiturgicalOrder`) al agregado; no-vacío como invariante de dominio.
S5: Definir puerto `LiturgyProgramRepository` (abstracta) y un read-model `LiturgyProgramReadModel` que incluye el canto completo.
S6: Casos de uso: create, find all, find by id, remove.
S7: Adaptador persistencia: `LiturgyProgramEntity`, `LiturgyProgramSongEntity`, mapper y `TypeOrmLiturgyProgramRepository` (valida que los cantos referenciados existan).
S8: Adaptador HTTP (`/liturgy-programs`, mismos endpoints) + DTOs con OpenAPI.
S9: Filtro global `DomainErrorFilter` (mapea DomainError → 400) y registrarlo en main.ts.
S10: Cablear `PlanningModule` en app.module y eliminar el legacy `liturgy-programs/`.
S11: Preservar contrato HTTP (rutas y payloads). Mejora: GET de id inexistente ahora responde 404 (antes 500).

## Tasks
T1 (S1,S2,S3,S4) — Dominio planning (MassDate, agregado, invariantes) — DONE
T2 (S5) — Puerto + read-model — DONE
T3 (S6) — Casos de uso — DONE
T4 (S7,S8) — Persistencia + HTTP — DONE
T5 (S9,S10) — Filtro global + wiring + retirar legacy — DONE
T6 (S11) — Verificación (build, tests, lint) — DONE — build OK, 49 tests OK, lint OK

## Log
L1: 2026-12-30 — "si, y me explicas los cambios"
L2: 2026-12-30 — Migración completada. Planning quedó hexagonal (domain → application → infrastructure); la invariante de orden litúrgico ahora vive en el agregado `LiturgyProgram`; se agregó VO `MassDate`; filtro global `DomainErrorFilter` mapea DomainError → 400; legacy `liturgy-programs/` eliminado. Mejora: GET de id inexistente ahora responde 404 (antes 500). Pendiente: commit (decisión del usuario).

