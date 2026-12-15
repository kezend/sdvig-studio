import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core';
import { books } from './schema';

export const publicationAccess=sqliteTable('publication_access',{
  bookId:text('book_id').primaryKey().references(()=>books.id,{onDelete:'cascade'}),
  password:text('password'),
  salt:text('salt'),
  downloadVersion:text('download_version'),
  revision:integer('revision').notNull(),
});

export const guestLinks=sqliteTable('guest_links',{
  id:text('id').primaryKey(),
  bookId:text('book_id').notNull().references(()=>books.id,{onDelete:'cascade'}),
  source:text('source').notNull(),
  expires:integer('expires').notNull(),
},t=>[index('guest_links_by_book').on(t.bookId,t.expires)]);
