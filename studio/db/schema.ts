import { sqliteTable, text, integer, index, primaryKey } from 'drizzle-orm/sqlite-core';

export const books = sqliteTable('books', {
  id: text('id').primaryKey(),
  owner: text('owner').notNull(),
  createdAt: integer('created_at').notNull(),
  updatedAt: integer('updated_at').notNull(),
  title: text('title').notNull(),
  author: text('author').notNull().default(''),
  settings: text('settings').notNull(),
  versionId: text('version_id').notNull(),
  token: text('token').unique(),
  liveVersionId: text('live_version_id'),
  snapshot: text('snapshot'),
  listed: integer('listed').notNull().default(0),
  listedAt: integer('listed_at'),
}, t => [index('by_owner').on(t.owner,t.updatedAt)]);

export const versions = sqliteTable('versions', {
  trim: text('trim'),
  format: text('format').notNull().default('image'),
  id: text('id').primaryKey(),
  bookId: text('book_id').notNull().references(()=>books.id, {onDelete:'cascade'}),
  createdAt: integer('created_at').notNull(),
  bytes: integer('bytes').notNull(),
  pages: integer('pages').notNull(),
  split: text('split').notNull(),
}, t => [index('by_book').on(t.bookId,t.createdAt)]);

export const metrics = sqliteTable('metrics', {
  versionId: text('version_id').notNull().references(()=>versions.id,{onDelete:'cascade'}),
  page: integer('page').notNull(),
  opens: integer('opens').notNull().default(0),
  visits: integer('visits').notNull().default(0),
  seconds: integer('seconds').notNull().default(0),
},t=>[primaryKey({columns:[t.versionId,t.page]})]);

export const uploads = sqliteTable('uploads', {
  multipartId: text('multipart_id'),
  hashes: text('hashes'),
  trim: text('trim'),
  cacheKey: text('cache_key'), stage: text('stage').notNull().default('legacy'),
  progress: integer('progress').notNull().default(0),
  touched: integer('touched').notNull().default(0),
  message: text('message'),
  id: text('id').primaryKey(),
  owner: text('owner').notNull(),
  bookId: text('book_id'),
  title: text('title').notNull(),
  createdAt: integer('created_at').notNull(),
  bytes: integer('bytes').notNull(),
  split: text('split').notNull(),
},t=>[index('pending_by_owner').on(t.owner,t.createdAt)]);

export const parts = sqliteTable('parts', {
  etag: text('etag'),
  uploadId: text('upload_id').notNull().references(()=>uploads.id,{onDelete:'cascade'}),
  name: text('name').notNull(),
  bytes: integer('bytes').notNull(),
},t=>[primaryKey({columns:[t.uploadId,t.name]})]);

export const accounts=sqliteTable('accounts',{
  owner:text('owner').primaryKey(),
  email:text('email').notNull().unique(),
  password:text('password').notNull(),
  salt:text('salt').notNull(),
  createdAt:integer('created_at').notNull(),
});
export const sessions=sqliteTable('sessions',{
  digest:text('digest').primaryKey(),
  owner:text('owner').notNull().references(()=>accounts.owner,{onDelete:'cascade'}),
  expires:integer('expires').notNull(),
},t=>[index('sessions_by_expiry').on(t.expires)]);
export const attempts=sqliteTable('attempts',{
  key:text('key').primaryKey(),
  tries:integer('tries').notNull(),
  expires:integer('expires').notNull(),
},t=>[index('attempts_by_expiry').on(t.expires)]);
export const authors=sqliteTable('authors',{
  owner:text('owner').primaryKey(),
  handle:text('handle').notNull().unique(),
  name:text('name').notNull(),
  bio:text('bio').notNull(),
  color:text('color').notNull(),
  visible:integer('visible').notNull(),
});

export * from './team';
export * from './access';
export * from './operations';

export const recovery=sqliteTable('password_resets',{
  digest:text('digest').primaryKey(),
  owner:text('owner').notNull().unique().references(()=>accounts.owner,{onDelete:'cascade'}),
  expires:integer('expires').notNull()
});
export const snapshots=sqliteTable('draft_backups',{
  bookId:text('book_id').notNull().references(()=>books.id,{onDelete:'cascade'}),
  versionId:text('version_id').notNull().references(()=>versions.id,{onDelete:'cascade'}),
  at:integer('at').notNull(),
  data:text('data').notNull()
},t=>[primaryKey({columns:[t.bookId,t.at]})]);
