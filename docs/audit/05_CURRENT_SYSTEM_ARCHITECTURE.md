# Current system architecture

The product is a split web client and modular NestJS monolith. AppModule loads configuration, cache, throttler metadata, scheduler, Prisma, auth, stocks and health. Prisma connects during module initialization. Services share one database and use in-process DI. No queue processor, scheduled callback, separate model process or worker entry point was located. The React client caches query results and stores JWT/session data in browser storage. Synchronous financial transformations run inside asynchronous request handlers. Provider delays, database availability and the shared backend process are critical dependencies. Local import evidence is available in the file inventory. Dynamic dependency cycles were outside runtime verification.

## 1. System context

~~~mermaid
flowchart LR
    User --> Next[Next.js terminal]
    Next --> Nest[NestJS API]
    Nest --> DB[(PostgreSQL)]
    Nest --> Cache[(Redis or memory)]
    Nest --> PSX[PSX ZIP and historical provider]
    Nest --> Providers[NewsAPI, IMF request and Gemini]
~~~

## 2. Application architecture

~~~mermaid
flowchart TD
    Layout[Root layout] --> AuthCtx[Auth context]
    Layout --> Query[React Query provider]
    Query --> Axios[Axios client]
    AuthCtx --> Auth[Auth controller]
    Axios --> Stock[Stocks controller]
    Axios --> Health[Health controller]
    Stock --> StockSvc[Stocks service]
    StockSvc --> Prisma[Prisma service]
    Auth --> Prisma
    Health --> Prisma
~~~

## 3. Component relationships

~~~mermaid
flowchart LR
    StocksService --> DataEngine
    StocksService --> DataSources
    StocksService --> ShariaService
    StocksService --> IntelligenceService
    DataEngine --> Cache
    DataEngine --> Prisma
    ShariaService --> Prisma
    IntelligenceService --> Prisma
    IntelligenceService --> Gemini
~~~

## 4. Financial data flow

~~~mermaid
flowchart LR
    Fixture[Literal live quotes] --> Store[Company lookup and daily upsert]
    Historical[Historical HTTP response] --> Store
    Store --> Price[(Price)]
    ZIP[PSX ZIP] --> Parse[Naive CSV parser]
    Parse --> Membership[(Company and KMI30Index)]
    Price --> Views[Terminal and memo context]
    Fundamentals --> Gates[Shariah gates]
    Gates --> Compliance[(ShariaCompliance)]
~~~

## 5. Request lifecycle

~~~mermaid
sequenceDiagram
    participant W as Web client
    participant N as Nest + Helmet/CORS
    participant G as Guards and pipes
    participant S as Controller/service
    participant D as Prisma / HTTP provider
    W->>N: JSON request, optional bearer token
    N->>G: Route dispatch
    G->>S: Guarded and transformed input where configured
    S->>D: Await data when needed
    D-->>S: Result or failure
    S-->>W: JSON response / HTTP error
~~~

## 6. Declared local deployment

~~~mermaid
flowchart LR
    Host[Developer machine] --> Front[Frontend port 3001, Dockerfile missing]
    Host --> Back[Backend port 3000, Dockerfile present]
    Back --> Pg[Compose Postgres 16]
    Back -. configured cache .-> Redis[Compose Redis 7]
    Pg --> Volume[(postgres_data)]
~~~

See backend/src/main.ts:7–36, backend/src/app.module.ts:14–44 and docker-compose.yml.

Local static import traversal found 0 cycle indicators among 97 resolved first-party imports. This excludes package internals, runtime provider edges and generated code.

