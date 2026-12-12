/**
 * Articles techniques du portfolio (données structurées FR/EN).
 */

import type { Locale } from "@/shared/i18n";

export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO yyyy-mm-dd
  readingTime: number; // minutes
  tags: string[];
  category: string;
  highlightKeyword?: string;
  i18nKey: "a1" | "a2" | "a3";
  content: Record<Locale, ContentBlock[]>;
}

/* ----------------------------------------------------------
 * Post 1 : Clean Architecture en Node.js
 * ---------------------------------------------------------- */
const cleanArchitecturePost: BlogPost = {
  slug: "clean-architecture-nodejs",
  title: "Clean Architecture en Node.js : séparer le métier du framework",
  excerpt:
    "Pourquoi isoler la logique métier des détails techniques, et comment le faire concrètement avec NestJS.",
  date: "2024-11-15",
  readingTime: 6,
  tags: ["Architecture", "NestJS", "DDD"],
  category: "Architecture",
  highlightKeyword: "métier",
  i18nKey: "a1",
  content: {
    fr: [
      {
        type: "paragraph",
        text: "Sur un backend NestJS, on a vite fait de tout mettre dans les services injectables : les requêtes Prisma, les exceptions HTTP, les DTO et les règles métier au milieu. Au début, ça avance vite. Dès qu'une règle évolue ou qu'on veut écrire un test unitaire sans démarrer toute la base PostgreSQL, chaque fichier tire la moitié du framework avec lui.",
      },
      {
        type: "heading",
        text: "Sortir les règles métier du framework",
      },
      {
        type: "paragraph",
        text: "Sur QueueClock, la gestion d'un ticket de file d'attente comporte des transitions strictes : un ticket en attente peut être appelé sur un guichet, un ticket expiré ou annulé ne peut plus repasser en cours, et une dérogation change sa priorité. Garder ces règles dans une classe TypeScript pure, sans décorateur NestJS ni client Prisma, permet de les lire et de les tester directement.",
      },
      {
        type: "code",
        language: "typescript",
        code: `// domain/entities/queue-ticket.ts
export type TicketStatus = "waiting" | "called" | "served" | "cancelled" | "expired";

export class QueueTicket {
  constructor(
    public readonly id: string,
    public readonly queueId: string,
    public status: TicketStatus = "waiting",
    public counterId: string | null = null,
    public calledAt: Date | null = null,
  ) {}

  callToCounter(counterId: string, now: Date): void {
    if (this.status !== "waiting") {
      throw new Error(\`Impossible d'appeler un ticket au statut "\${this.status}".\`);
    }
    this.status = "called";
    this.counterId = counterId;
    this.calledAt = now;
  }

  markServed(): void {
    if (this.status !== "called") {
      throw new Error("Seul un ticket appelé peut être clôturé.");
    }
    this.status = "served";
  }

  expireIfStale(now: Date, graceWindowMs: number): boolean {
    if (this.status !== "called" || !this.calledAt) return false;
    if (now.getTime() - this.calledAt.getTime() < graceWindowMs) return false;
    this.status = "expired";
    return true;
  }
}

// domain/ports/ticket.repository.ts
export interface TicketRepository {
  findById(id: string): Promise<QueueTicket | null>;
  save(ticket: QueueTicket): Promise<void>;
}`,
      },
      {
        type: "paragraph",
        text: "Dans NestJS, le module d'infrastructure fournit ensuite l'adaptateur Prisma qui implémente TicketRepository. Le cas d'usage dépend de l'interface, jamais de l'ORM. On peut tester l'expiration ou le rappel d'un ticket en quelques millisecondes avec un dépôt en mémoire, et réutiliser exactement la même entité dans un contrôleur HTTP comme dans un worker BullMQ.",
      },
      {
        type: "heading",
        text: "Les vrais compromis à accepter",
      },
      {
        type: "paragraph",
        text: "Cette séparation a un coût réel : plus de fichiers, du mapping entre les modèles Prisma et les entités du domaine, et un peu de câblage d'injection dans les modules NestJS. L'appliquer aveuglément partout ralentit l'équipe pour rien.",
      },
      {
        type: "list",
        items: [
          "Utile sur les modules à règles denses (sessions de guichet, transitions de ticket, validation de parcours) où un bug métier coûte cher.",
          "Inutile sur un CRUD d'administration simple (lister des établissements, éditer un libellé) : un service NestJS + Prisma direct y est plus lisible.",
          "Indispensable d'éviter les abstractions vides : si une interface ne sert qu'à masquer une requête SQL complexe de reporting, mieux vaut écrire la requête directement côté lecture.",
        ],
      },
      {
        type: "paragraph",
        text: "Le bon critère reste pragmatique : isoler le cœur où vivent les invariants métier, et laisser le reste simple.",
      },
    ],
    en: [
      {
        type: "paragraph",
        text: "In a NestJS backend, it is easy to drop everything into injectable services: Prisma queries, HTTP exceptions, DTOs, and domain rules all in the same method. It feels fast at first. The moment a rule changes or you want a unit test without booting PostgreSQL, every file drags half the framework along with it.",
      },
      {
        type: "heading",
        text: "Keeping domain rules out of the framework",
      },
      {
        type: "paragraph",
        text: "In QueueClock, a queue ticket follows strict state transitions: a waiting ticket can be called to a counter, an expired or cancelled ticket cannot re-enter the line, and an override changes its priority. Putting those checks inside a plain TypeScript class, free of NestJS decorators or Prisma types, makes the rules obvious to read and trivial to test.",
      },
      {
        type: "code",
        language: "typescript",
        code: `// domain/entities/queue-ticket.ts
export type TicketStatus = "waiting" | "called" | "served" | "cancelled" | "expired";

export class QueueTicket {
  constructor(
    public readonly id: string,
    public readonly queueId: string,
    public status: TicketStatus = "waiting",
    public counterId: string | null = null,
    public calledAt: Date | null = null,
  ) {}

  callToCounter(counterId: string, now: Date): void {
    if (this.status !== "waiting") {
      throw new Error(\`Cannot call a ticket in status "\${this.status}".\`);
    }
    this.status = "called";
    this.counterId = counterId;
    this.calledAt = now;
  }

  markServed(): void {
    if (this.status !== "called") {
      throw new Error("Only a called ticket can be marked as served.");
    }
    this.status = "served";
  }

  expireIfStale(now: Date, graceWindowMs: number): boolean {
    if (this.status !== "called" || !this.calledAt) return false;
    if (now.getTime() - this.calledAt.getTime() < graceWindowMs) return false;
    this.status = "expired";
    return true;
  }
}

// domain/ports/ticket.repository.ts
export interface TicketRepository {
  findById(id: string): Promise<QueueTicket | null>;
  save(ticket: QueueTicket): Promise<void>;
}`,
      },
      {
        type: "paragraph",
        text: "In NestJS, the infrastructure module binds a Prisma adapter to TicketRepository. The use case only imports the interface, never the ORM. Testing ticket expiration or counter transitions runs in milliseconds with an in-memory map, and the same entity works identically inside an HTTP controller and a BullMQ worker.",
      },
      {
        type: "heading",
        text: "The actual trade-offs",
      },
      {
        type: "paragraph",
        text: "This boundary comes with real overhead: extra files, mapping between Prisma records and domain entities, and provider wiring in NestJS modules. Enforcing it on every endpoint slows development down without paying back.",
      },
      {
        type: "list",
        items: [
          "Worth the effort on rule-heavy modules (counter sessions, ticket transitions, route validation) where a subtle state bug breaks operations.",
          "Unnecessary on basic admin CRUD (listing institutions, updating labels), where a straightforward NestJS + Prisma service is easier to maintain.",
          "Avoid hollow abstractions for reporting queries: read-only aggregations belong directly in SQL or Prisma rather than behind a generic repository.",
        ],
      },
      {
        type: "paragraph",
        text: "A practical rule works best: isolate the core where invariants actually live, and keep everything around it direct.",
      },
    ],
  },
};

/* ----------------------------------------------------------
 * Post 2 : WebSockets + Redis
 * ---------------------------------------------------------- */
const websocketsPost: BlogPost = {
  slug: "websockets-redis-temps-reel",
  title: "WebSockets et Redis : faire passer le temps réel à l'échelle",
  excerpt:
    "Comment Redis pub/sub synchronise des clients temps réel répartis sur plusieurs instances backend.",
  date: "2024-10-02",
  readingTime: 7,
  tags: ["Temps réel", "Redis", "WebSockets"],
  category: "Systèmes distribués",
  highlightKeyword: "échelle",
  i18nKey: "a2",
  content: {
    fr: [
      {
        type: "paragraph",
        text: "Sur un seul processus Node.js, Socket.io garde en mémoire la liste des sockets abonnés à chaque salle (room). Quand un guichet appelle le ticket suivant, un simple emit diffuse la mise à jour à tout le monde. Dès qu'on lance une deuxième instance backend derrière un load balancer, cette table en mémoire se retrouve coupée en deux : un visiteur connecté sur l'instance A ne reçoit jamais un appel déclenché sur l'instance B.",
      },
      {
        type: "heading",
        text: "Synchroniser les salles avec @socket.io/redis-adapter",
      },
      {
        type: "paragraph",
        text: "Sur QueueClock, plutôt que de bricoler un routage manuel entre instances, on branche l'adaptateur officiel @socket.io/redis-adapter sur deux clients ioredis (un pour publier, un pour écouter). Le code métier dans le gateway ne change pas : il continue d'émettre vers une room queue:<id>, et Redis relaie le paquet à toutes les instances pour qu'elles diffusent à leurs sockets locaux.",
      },
      {
        type: "code",
        language: "typescript",
        code: `// realtime/redis-io.adapter.ts
import { IoAdapter } from "@nestjs/platform-socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import Redis from "ioredis";
import type { ServerOptions } from "socket.io";

export class RedisIoAdapter extends IoAdapter {
  private adapterConstructor!: ReturnType<typeof createAdapter>;

  async connectToRedis(redisUrl: string): Promise<void> {
    const pubClient = new Redis(redisUrl);
    const subClient = pubClient.duplicate();
    await Promise.all([pubClient.ping(), subClient.ping()]);
    this.adapterConstructor = createAdapter(pubClient, subClient);
  }

  override createIOServer(port: number, options?: ServerOptions) {
    const server = super.createIOServer(port, options);
    server.adapter(this.adapterConstructor);
    return server;
  }
}

// realtime/queue.gateway.ts
@WebSocketGateway({ namespace: "/queue" })
export class QueueGateway {
  @WebSocketServer()
  server!: Server;

  @SubscribeMessage("queue:join")
  handleJoin(
    @MessageBody() { queueId }: { queueId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(\`queue:\${queueId}\`);
  }

  emitTicketCalled(queueId: string, ticketNumber: string, counterLabel: string) {
    this.server.to(\`queue:\${queueId}\`).emit("ticket:called", {
      ticketNumber,
      counterLabel,
      at: Date.now(),
    });
  }
}`,
      },
      {
        type: "heading",
        text: "Ce que Redis pub/sub ne règle pas",
      },
      {
        type: "paragraph",
        text: "Redis pub/sub livre les messages au fil de l'eau, sans historique ni garantie de réception. Si un client mobile passe dans un ascenseur ou perd sa connexion 4G pendant trente secondes, il manque les événements émis entre-temps. S'appuyer uniquement sur les événements WebSocket crée vite des écrans désynchronisés.",
      },
      {
        type: "list",
        items: [
          "À chaque reconnexion (événement connect côté Expo), l'application mobile recharge l'état courant du ticket via un endpoint REST avant de se réabonner à la room.",
          "La source de vérité reste PostgreSQL : les événements Socket.io servent à pousser les mises à jour rapidement, jamais à reconstituer l'état complet.",
          "Si le handshake Socket.io démarre en HTTP long-polling avant l'upgrade WebSocket, le load balancer a quand même besoin de sticky sessions (ou il faut forcer transports: ['websocket']).",
        ],
      },
      {
        type: "paragraph",
        text: "Pour diffuser des positions de file et des temps d'attente estimés, ce couple adaptateur Redis + resynchronisation REST à la reconnexion reste simple à opérer et facile à déboguer. Si on a besoin de rejouer des événements manqués côté serveur, il faut passer sur Redis Streams ou un broker persistant.",
      },
    ],
    en: [
      {
        type: "paragraph",
        text: "On a single Node.js process, Socket.io keeps every room subscription in local memory. When a counter calls the next ticket, one emit reaches every connected visitor. The moment you run a second backend instance behind a load balancer, that in-memory table splits in two: a visitor connected to instance A misses every event triggered on instance B.",
      },
      {
        type: "heading",
        text: "Syncing rooms with @socket.io/redis-adapter",
      },
      {
        type: "paragraph",
        text: "In QueueClock, instead of writing custom cross-node routing, we plug @socket.io/redis-adapter on top of two ioredis clients (one publisher, one subscriber). The gateway code stays identical: it emits to a room named queue:<id>, and Redis fans the packet out so every instance delivers it to its local sockets.",
      },
      {
        type: "code",
        language: "typescript",
        code: `// realtime/redis-io.adapter.ts
import { IoAdapter } from "@nestjs/platform-socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import Redis from "ioredis";
import type { ServerOptions } from "socket.io";

export class RedisIoAdapter extends IoAdapter {
  private adapterConstructor!: ReturnType<typeof createAdapter>;

  async connectToRedis(redisUrl: string): Promise<void> {
    const pubClient = new Redis(redisUrl);
    const subClient = pubClient.duplicate();
    await Promise.all([pubClient.ping(), subClient.ping()]);
    this.adapterConstructor = createAdapter(pubClient, subClient);
  }

  override createIOServer(port: number, options?: ServerOptions) {
    const server = super.createIOServer(port, options);
    server.adapter(this.adapterConstructor);
    return server;
  }
}

// realtime/queue.gateway.ts
@WebSocketGateway({ namespace: "/queue" })
export class QueueGateway {
  @WebSocketServer()
  server!: Server;

  @SubscribeMessage("queue:join")
  handleJoin(
    @MessageBody() { queueId }: { queueId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(\`queue:\${queueId}\`);
  }

  emitTicketCalled(queueId: string, ticketNumber: string, counterLabel: string) {
    this.server.to(\`queue:\${queueId}\`).emit("ticket:called", {
      ticketNumber,
      counterLabel,
      at: Date.now(),
    });
  }
}`,
      },
      {
        type: "heading",
        text: "What Redis pub/sub does not solve",
      },
      {
        type: "paragraph",
        text: "Redis pub/sub is fire-and-forget: there is no message log and no delivery guarantee. If a customer on mobile walks into an elevator or drops 4G for thirty seconds, those socket events are gone. Treating WebSocket events as the sole state source quickly leaves screens out of sync.",
      },
      {
        type: "list",
        items: [
          "On every reconnect (the connect event in Expo), the mobile client fetches the current ticket snapshot over REST before rejoining the room.",
          "PostgreSQL remains the source of truth: Socket.io pushes timely updates, while REST guarantees consistent recovery.",
          "If Socket.io begins with HTTP long-polling before upgrading to WebSocket, the load balancer still needs sticky sessions unless you restrict transports to ['websocket'].",
        ],
      },
      {
        type: "paragraph",
        text: "For broadcasting queue positions and wait-time estimates, pairing the Redis adapter with a REST resync on reconnect stays simple to run and easy to debug. When you actually need server-side replay, move up to Redis Streams or a persistent broker.",
      },
    ],
  },
};

/* ----------------------------------------------------------
 * Post 3 : DDD : modéliser le métier
 * ---------------------------------------------------------- */
const dddPost: BlogPost = {
  slug: "ddd-modeliser-le-metier",
  title: "Domain-Driven Design : modéliser le métier avant le code",
  excerpt:
    "Langage commun, bounded contexts, agrégats : des outils pour que le code parle le langage du métier.",
  date: "2024-08-20",
  readingTime: 6,
  tags: ["DDD", "Architecture", "Métier"],
  category: "Architecture",
  highlightKeyword: "métier",
  i18nKey: "a3",
  content: {
    fr: [
      {
        type: "paragraph",
        text: "Quand on démarre un projet, le réflexe classique consiste à ouvrir le schéma SQL, créer cinq tables et brancher des contrôleurs dessus. On se retrouve très vite avec des règles dispersées entre le front, deux contrôleurs et un cron. L'intérêt principal du Domain-Driven Design est de retarder ce réflexe : nommer d'abord les concepts exacts du métier et regrouper les règles qui doivent toujours rester vraies ensemble.",
      },
      {
        type: "heading",
        text: "Ce qu'on garde concrètement du DDD",
      },
      {
        type: "paragraph",
        text: "Le livre bleu de DDD couvre beaucoup de patterns lourds qui n'ont de sens qu'à grande échelle. Sur des projets de taille moyenne comme Parkour ou Editalis, trois idées font l'essentiel du travail :",
      },
      {
        type: "list",
        items: [
          "Un vocabulaire partagé : les mêmes noms dans les discussions, les tickets et les classes. Si l'équipe parle d'une session de suivi, d'un défi et d'un podium, le code utilise exactement ces termes.",
          "Des frontières de modules nettes : dans Parkour, le module tracking valide les points GPS et calcule la distance, pendant que gamification attribue les badges et met à jour le classement. Chacun possède ses propres tables et ses propres invariants.",
          "Des invariants gardés au même endroit : une transition d'état ne se fait jamais en modifiant un champ public au hasard depuis un service externe, mais via une méthode qui vérifie les préconditions.",
        ],
      },
      {
        type: "heading",
        text: "Exemple sur une session de suivi GPS",
      },
      {
        type: "paragraph",
        text: "Sur une course suivie par GPS, un point reçu hors ordre ou avec une vitesse physiquement impossible (un saut de 400 mètres en 2 secondes dû à une dérive capteur) ne doit jamais fausser la distance cumulée ni valider un défi. En concentrant cette garde dans l'agrégat de session, impossible d'oublier la vérification sur une route secondaire.",
      },
      {
        type: "code",
        language: "typescript",
        code: `// modules/tracking/domain/run-session.ts
export interface GpsPoint {
  lat: number;
  lng: number;
  timestampMs: number;
}

const MAX_HUMAN_SPEED_MPS = 12.5; // ~45 km/h max sur sprint court

export class RunSession {
  private lastPoint: GpsPoint | null = null;
  private totalMeters = 0;

  constructor(
    public readonly id: string,
    public readonly runnerId: string,
    public status: "running" | "finished" = "running",
  ) {}

  recordPoint(point: GpsPoint, distanceMeters: (a: GpsPoint, b: GpsPoint) => number): boolean {
    if (this.status !== "running") {
      throw new Error("Impossible d'enregistrer un point sur une session terminée.");
    }

    if (!this.lastPoint) {
      this.lastPoint = point;
      return true;
    }

    const dtSec = (point.timestampMs - this.lastPoint.timestampMs) / 1000;
    if (dtSec <= 0) return false; // point dupliqué ou hors ordre

    const delta = distanceMeters(this.lastPoint, point);
    if (delta / dtSec > MAX_HUMAN_SPEED_MPS) {
      return false; // rejet anti-dérive GPS
    }

    this.totalMeters += delta;
    this.lastPoint = point;
    return true;
  }

  finish(): { totalMeters: number } {
    if (this.status === "finished") {
      throw new Error("La session est déjà clôturée.");
    }
    this.status = "finished";
    return { totalMeters: Math.round(this.totalMeters) };
  }
}`,
      },
      {
        type: "paragraph",
        text: "Ce bout de code ne parle ni de TypeORM ni de Socket.io. Si le seuil anti-dérive évolue ou si on ajoute un filtre d'altitude, il n'y a qu'un seul endroit à modifier et à tester. Le piège à éviter reste la sur-modélisation : créer des Value Objects pour chaque chaîne de caractères ou un bus d'événements distribué pour un monolithe modulaire ajoute de la friction sans résoudre de problème réel.",
      },
    ],
    en: [
      {
        type: "paragraph",
        text: "At the start of a project, the default habit is to open a SQL schema, create five tables, and wire controllers directly to them. Soon enough, business rules end up scattered across the frontend, two controllers, and a cron job. The most useful part of Domain-Driven Design is pausing that habit: name the real concepts first, and group the rules that must always hold true together.",
      },
      {
        type: "heading",
        text: "What actually pays off in practice",
      },
      {
        type: "paragraph",
        text: "Classic DDD literature introduces plenty of heavy machinery built for huge organisations. On medium-sized projects like Parkour or Editalis, three practices carry most of the value:",
      },
      {
        type: "list",
        items: [
          "Shared vocabulary: the exact same terms in conversations, issue trackers, and code. When the team talks about a tracking session, a challenge, and a podium, the codebase uses those exact words.",
          "Clear module boundaries: in Parkour, the tracking module validates GPS coordinates and computes distance, while gamification awards badges and updates leaderboards. Each owns its own tables and invariants.",
          "Centralised invariants: state never changes by mutating a column from an unrelated service; it goes through a method that enforces the preconditions.",
        ],
      },
      {
        type: "heading",
        text: "Example on a GPS tracking session",
      },
      {
        type: "paragraph",
        text: "During a GPS-tracked run, an out-of-order coordinate or a physically impossible jump (400 metres in 2 seconds from sensor drift) must never inflate total distance or unlock a challenge. Keeping that guard inside the session aggregate guarantees no endpoint or socket handler can bypass it.",
      },
      {
        type: "code",
        language: "typescript",
        code: `// modules/tracking/domain/run-session.ts
export interface GpsPoint {
  lat: number;
  lng: number;
  timestampMs: number;
}

const MAX_HUMAN_SPEED_MPS = 12.5; // ~45 km/h ceiling for short sprints

export class RunSession {
  private lastPoint: GpsPoint | null = null;
  private totalMeters = 0;

  constructor(
    public readonly id: string,
    public readonly runnerId: string,
    public status: "running" | "finished" = "running",
  ) {}

  recordPoint(point: GpsPoint, distanceMeters: (a: GpsPoint, b: GpsPoint) => number): boolean {
    if (this.status !== "running") {
      throw new Error("Cannot record points on a finished session.");
    }

    if (!this.lastPoint) {
      this.lastPoint = point;
      return true;
    }

    const dtSec = (point.timestampMs - this.lastPoint.timestampMs) / 1000;
    if (dtSec <= 0) return false; // duplicate or out-of-order sample

    const delta = distanceMeters(this.lastPoint, point);
    if (delta / dtSec > MAX_HUMAN_SPEED_MPS) {
      return false; // reject GPS drift spike
    }

    this.totalMeters += delta;
    this.lastPoint = point;
    return true;
  }

  finish(): { totalMeters: number } {
    if (this.status === "finished") {
      throw new Error("Session is already finished.");
    }
    this.status = "finished";
    return { totalMeters: Math.round(this.totalMeters) };
  }
}`,
      },
      {
        type: "paragraph",
        text: "Nothing in this file knows about TypeORM or Socket.io. If the anti-drift threshold changes or we add an elevation filter, there is one place to update and test. The main trap to avoid is over-modelling: wrapping every string in a Value Object or introducing a distributed event bus inside a modular monolith adds ceremony without solving an actual problem.",
      },
    ],
  },
};

/* ----------------------------------------------------------
 * Export (tri par date décroissante)
 * ---------------------------------------------------------- */
export const posts: BlogPost[] = [
  cleanArchitecturePost,
  websocketsPost,
  dddPost,
].sort((a, b) => (a.date < b.date ? 1 : -1));

/* ----------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------- */
export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getNextPost(slug: string): BlogPost | null {
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  return posts[(i + 1) % posts.length];
}

export function isPostSlug(slug: string): boolean {
  return posts.some((p) => p.slug === slug);
}

export function formatPostDate(iso: string, locale: Locale = "fr"): string {
  const d = new Date(iso);
  return d.toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
