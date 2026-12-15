import {sqliteTable,text,integer,index,uniqueIndex,primaryKey} from 'drizzle-orm/sqlite-core';
import {books, versions} from './schema';

// A single-use invitation becomes a membership when claimed. The raw invitation
// secret never enters the database. NULLs are distinct in SQLite unique indexes.
export const teamMembers=sqliteTable('team_members',{
  id:text('id').primaryKey(),
  bookId:text('book_id').notNull().references(()=>books.id,{onDelete:'cascade'}),
  digest:text('digest').unique(),
  member:text('member'),
  name:text('name').notNull(),
  role:text('role').notNull(),
  expires:integer('expires').notNull(),
  createdAt:integer('created_at').notNull(),
},t=>[uniqueIndex('team_book_member').on(t.bookId,t.member),index('team_by_member').on(t.member,t.bookId)]);

export const teamDecisions=sqliteTable('team_decisions',{
  bookId:text('book_id').notNull().references(()=>books.id,{onDelete:'cascade'}),
  participant:text('participant').notNull(),
  revision:text('revision').notNull(),
  decision:text('decision').notNull(),
  createdAt:integer('created_at').notNull(),
},t=>[primaryKey({columns:[t.bookId,t.participant]})]);

export const teamComments=sqliteTable('team_comments',{
  id:integer('id').primaryKey({autoIncrement:true}),
  bookId:text('book_id').notNull().references(()=>books.id,{onDelete:'cascade'}),
  versionId:text('version_id').notNull().references(()=>versions.id,{onDelete:'cascade'}),
  revision:text('revision').notNull(),
  participant:text('participant').notNull(),
  name:text('name').notNull(),
  role:text('role').notNull(),
  page:integer('page').notNull(),
  body:text('body').notNull(),
  createdAt:integer('created_at').notNull(),
  resolved:integer('resolved').notNull().default(0),
},t=>[index('team_version_comments').on(t.bookId,t.versionId,t.id),index('team_spread_comments').on(t.bookId,t.versionId,t.page,t.id)]);

