# SKILL.md — Guía de Arquitectura DDD + Hexagonal para NestJS

## 1. Principios fundamentales

- **Dominio agnóstico**: el núcleo del dominio (`/domain`) no puede importar `@nestjs`, `typeorm`, `class-validator` ni ninguna otra librería externa. Debe ser TypeScript puro.
- **Inversión de dependencias**: el dominio define los puertos (interfaces). La infraestructura implementa dichos puertos (adaptadores).
- **Inmutabilidad y validaciones**: las entidades y los value objects del dominio son responsables de mantener sus propias invariantes de negocio desde la instanciación.

## 2. Estructura de directorios por bounded context

```text
src/
└── [bounded-context]/                # Ej: songs
    ├── domain/                       # 🟢 Capa de dominio (núcleo puro)
    │   ├── models/                   # Entidades y aggregate roots
    │   ├── value-objects/            # Value objects inmutables
    │   ├── events/                   # Domain events
    │   ├── exceptions/               # Excepciones de negocio personalizadas
    │   └── ports/
    │       ├── inbound/              # Casos de uso (interfaces de entrada)
    │       └── outbound/             # Repositorios / servicios (interfaces de salida)
    │
    ├── application/                  # 🟡 Capa de aplicación (orquestación)
    │   ├── use-cases/                # Implementación de los casos de uso
    │   └── dtos/                     # DTOs internos del caso de uso
    │
    ├── infrastructure/               # 🔴 Capa de infraestructura (adaptadores)
    │   ├── adapters/
    │   │   ├── inbound/              # Controladores HTTP, consumidores de eventos, CLI
    │   │   │   └── http/
    │   │   └── outbound/             # Persistencia, clientes API externos
    │   │       └── persistence/
    │   │           ├── entities/      # Entidades de TypeORM / ORM
    │   │           ├── mappers/       # Traductores: ORM ↔ dominio
    │   │           └── repositories/  # Implementación del puerto outbound
    │   └── config/
    │
    └── [bounded-context].module.ts  # Módulo de NestJS (inyección de dependencias)
```

## 3. Reglas de capas y responsabilidades

### A. Dominio (`/domain`)

- **Value Objects (VO)**: encapsulan validaciones atómicas, por ejemplo `SongTitle` o `Bpm`. Son inmutables.
- **Entidades**: tienen identidad propia (ID). Manejan las reglas del estado de negocio.
- **Puertos inbound**: interfaces que definen los métodos ejecutables por el cliente, por ejemplo `CreateSongUseCase`.
- **Puertos outbound**: abstraen el acceso a datos o servicios externos, por ejemplo `SongRepositoryPort`.

### B. Aplicación (`/application`)

- Orquesta el flujo de información ejecutando los casos de uso.
- No contiene lógica de infraestructura (HTTP, SQL) ni reglas avanzadas de negocio; esas viven en el dominio.
- Llama a los puertos outbound para persistir o consultar información.

### C. Infraestructura (`/infrastructure`)

- **Adaptador inbound**: controladores de NestJS (`@Controller()`). Mapean las peticiones HTTP a los DTOs de aplicación y ejecutan el caso de uso.
- **Adaptador outbound**: repositorios concretos de TypeORM (`@Injectable()`). Convierten entidades de TypeORM a entidades de dominio mediante un mapper bidireccional.

## 4. Convenciones de nomenclatura

| Elemento | Convención de nombre | Ejemplo |
| --- | --- | --- |
| Entidad del dominio | `[nombre].model.ts` | `song.model.ts` |
| Value Object | `[nombre].vo.ts` | `song-key.vo.ts` |
| Puerto inbound | `[nombre].use-case.ts` | `create-song.use-case.ts` |
| Puerto outbound | `[nombre].repository.port.ts` | `song.repository.port.ts` |
| Caso de uso (implementación) | `[nombre].service.ts` | `create-song.service.ts` |
| Adaptador HTTP | `[nombre].controller.ts` | `song.controller.ts` |
| Adaptador DB | `[nombre].typeorm.repository.ts` | `song.typeorm.repository.ts` |
| Entidad ORM | `[nombre].orm-entity.ts` | `song.orm-entity.ts` |
| Mapper | `[nombre].mapper.ts` | `song.mapper.ts` |

## 5. Estrategia de inyección de dependencias en NestJS

Dado que NestJS usa clases concretas para la inyección de dependencias y el dominio usa interfaces (que no existen en runtime de JavaScript), se deben utilizar `Symbols` o tokens en string para el registro en los módulos.

### Patrón de registro (`songs.module.ts`)

```ts
export const SONG_REPOSITORY_TOKEN = 'SONG_REPOSITORY_PORT';

@Module({
  controllers: [SongsController],
  providers: [
    // Inyección de caso de uso
    CreateSongService,

    // Inyección de puerto outbound -> adaptador
    {
      provide: SONG_REPOSITORY_TOKEN,
      useClass: SongTypeOrmRepository,
    },
  ],
  exports: [CreateSongService],
})
export class SongsModule {}
```

## 6. Manejo de errores y excepciones

- Las excepciones de negocio deben extender una clase base `DomainException`.
- Los adaptadores inbound (controladores) deben capturar o traducir estas excepciones del dominio a respuestas adecuadas del protocolo, por ejemplo mapear `SongNotFoundException` a `404 Not Found`.

## 7. Estrategia de pruebas

### Pruebas unitarias (`.spec.ts`)

- Se aplican estrictamente a entidades del dominio y casos de uso.
- No requieren levantar contexto de NestJS ni bases de datos.
- Se prueban pasando implementaciones en memoria (in-memory mocks) de los puertos.

### Pruebas de integración

- Se aplican a los adaptadores de infraestructura.
- Verifican que TypeORM ejecuta el SQL correcto y que los mappers funcionan.

### Pruebas E2E

- Verificación de flujos HTTP completos atacando la API levantada.

## Resumen

La idea central de esta arquitectura es mantener el corazón del negocio libre de dependencias técnicas, dejando que la infraestructura adapte los detalles de implementación, como HTTP, persistencia o APIs externas, sin contaminar la lógica del dominio.
