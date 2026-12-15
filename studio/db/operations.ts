import {sqliteTable,text,integer,primaryKey} from 'drizzle-orm/sqlite-core';
import {books} from './schema';

export const catalogHolds=sqliteTable('catalog_holds',{
  bookId:text('book_id').primaryKey().references(()=>books.id,{onDelete:'cascade'}),
  reason:text('reason').notNull(),
  changedAt:integer('changed_at').notNull(),
});

// Hourly aggregates only. Values in "area" come from a fixed vocabulary.
export const apiHealth=sqliteTable('api_health',{
  hour:integer('hour').notNull(),
  area:text('area').notNull(),
  status:integer('status').notNull(),
  hits:integer('hits').notNull(),
  elapsed:integer('elapsed').notNull(),
  slow:integer('slow').notNull(),
  peak:integer('peak').notNull(),
},t=>[primaryKey({columns:[t.hour,t.area,t.status]})]);
