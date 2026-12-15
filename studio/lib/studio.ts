import {design,papers,insert,shot} from './design.mjs';
export type Scene=ReturnType<typeof shot>;
export type Insert=ReturnType<typeof insert>;
export type Design=ReturnType<typeof design>;
import {bindings,defaultMaterials} from './materials.mjs';
import {layouts} from './motion.mjs';
export const views = {...layouts,
  case: "Обложка", studio: "Студия", read: "Чтение", orbit: "Полёт", show: "Показ",
  fan: "Веер", ring: "Орбита", wave: "Волна", tunnel: "Тоннель", table: "3D-стол", archive: "Архив",
} as const;
export type Settings = {
  paper:keyof typeof papers;
  design:Design;
  light:"studio"|"soft"|"contrast";
  binding:string;
  bindingType:keyof typeof bindings;
  thread:string;
  vellum:number[];
  vellumInk:'process'|'white'|'opaque';
  translucency:number;
  start:number;
  view:keyof typeof views;
};
export const initialSettings:Settings = {design:design(),paper:"silk",light:"studio",binding:"#142544",start:1,view:"case",...defaultMaterials,bindingType:'glue',vellumInk:'process'};
export type Trim={w:number;h:number;mixed?:boolean;estimated?:boolean};
export type Book = {
  role?:'editor'|'reviewer';
  trim:Trim|null;split:boolean[];
  id:string; title:string; author:string; createdAt:number; updatedAt:number;
  versionId:string; liveVersionId:string|null; token:string|null; versionCount:number;
  pages:number; cover:string; dirty:boolean; listed:boolean; settings:Settings;
};
export type Version = {id:string;createdAt:number;bytes:number;pages:number;split:boolean[]};
export type Metric = {versionId:string;page:number;opens:number;visits:number;seconds:number};

export type Author={name:string;handle:string;bio:string;color:string;visible:boolean};
export type Edition={front?:string;token:string;versionId:string;title:string;author:string;published:number;pages:number;profile:Author};
export type Job={id:string;cacheKey:string|null;title:string;stage:string;bookId:string|null;progress:number;count:number;message:string|null;bytes:number};
