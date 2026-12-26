import {
  type ColumnType,
  type Generated,
  Kysely,
  PostgresDialect,
  type Selectable,
} from 'kysely';
import pg, { type PoolConfig } from 'pg';

const { Pool } = pg;

/** Item do pedido conforme persistido na coluna `items` (JSONB) da tabela `public.orders`. */
export interface OrderItemRow {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

/** Definição da tabela `public.orders` espelhando as migrations em `supabase/migrations/`. */
export interface OrdersTable {
  id: Generated<number>;
  customer_name: string;
  order_type: 'dine-in' | 'takeaway';
  payment_method: 'pix' | 'debit' | 'credit' | null;
  status: 'pending' | 'paid' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  /** PostgreSQL `DECIMAL(10,2)` é retornado como `string` pelo driver `pg` (OID 1700). */
  total: ColumnType<string, number | string, number | string>;
  /** PostgreSQL `JSONB` é parseado automaticamente pelo driver `pg`. */
  items: OrderItemRow[];
  created_at: ColumnType<Date, string | undefined, never>;
  updated_at: ColumnType<Date, string | undefined, Date | string | undefined>;
}

export interface Database {
  orders: OrdersTable;
}

export type RawOrderRow = Selectable<OrdersTable>;
export type PersistedOrderRow = Omit<RawOrderRow, 'total'> & { total: number };

const DEFAULT_PG_PORT = 5432;
const DEFAULT_PG_DATABASE = 'postgres';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);

function extractHostname(target: string): string {
  try {
    return new URL(target).hostname;
  } catch {
    return target;
  }
}

function resolveSsl(target: string): PoolConfig['ssl'] {
  if (process.env.DB_SSL === 'false') {
    return false;
  }
  const hostname = extractHostname(target);
  if (LOCAL_HOSTS.has(hostname)) {
    return false;
  }
  return { rejectUnauthorized: false };
}

function getPoolConfig(): PoolConfig {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    return {
      connectionString: databaseUrl,
      ssl: resolveSsl(databaseUrl),
      max: 5,
    };
  }

  const host = process.env.DB_HOST;
  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD;
  if (host && user && password) {
    return {
      host,
      port: Number(process.env.DB_PORT ?? DEFAULT_PG_PORT),
      database: process.env.DB_NAME ?? process.env.DB_DATABASE ?? DEFAULT_PG_DATABASE,
      user,
      password,
      ssl: resolveSsl(host),
      max: 5,
    };
  }

  throw new Error(
    [
      'Credenciais do PostgreSQL não encontradas no ambiente.',
      'Defina DATABASE_URL (ou DB_HOST, DB_PORT, DB_NAME, DB_USER e DB_PASSWORD) no arquivo .env.local (sem prefixo VITE_).',
      'Exemplo (Session Pooler do Supabase):',
      'DATABASE_URL=postgresql://postgres.<seu-project-ref>:<SUA_SENHA>@aws-2-us-east-1.pooler.supabase.com:5432/postgres',
    ].join('\n'),
  );
}

/** Cria uma instância tipada do Kysely conectada ao PostgreSQL via `pg.Pool`. */
export function createDb(): Kysely<Database> {
  return new Kysely<Database>({
    dialect: new PostgresDialect({
      pool: new Pool(getPoolConfig()),
    }),
  });
}

/** Busca um pedido pelo `id` diretamente na tabela `public.orders` via Kysely. */
export async function findOrderById(
  db: Kysely<Database>,
  orderId: number,
): Promise<PersistedOrderRow | undefined> {
  const row = await db
    .selectFrom('orders')
    .selectAll()
    .where('id', '=', orderId)
    .executeTakeFirst();

  if (!row) {
    return undefined;
  }

  return {
    ...row,
    total: Number(row.total),
  };
}
