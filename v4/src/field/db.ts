
import Dexie,{type Table} from 'dexie'
import {validSnapshot,validInspection,validReading,type Inspection,type Reading,type Snapshot} from './model'
class FieldDB extends Dexie{
 inspections!:Table<Inspection,string>
 readings!:Table<Reading,string>
 constructor(){super('PedroMaintenanceTrackLabField');this.version(1).stores({inspections:'id,asset,date',readings:'id,inspectionId,asset,component,instance,date'})}
}
export const db=new FieldDB()
export async function snapshot():Promise<Snapshot>{return db.transaction('r',db.inspections,db.readings,async()=>({schema:1 as const,inspections:await db.inspections.toArray(),readings:await db.readings.toArray()}))}
export async function saveInspection(i:Inspection){if(!validInspection(i))throw Error('invalid');await db.inspections.add(i)}
export async function saveReading(r:Reading){if(!validReading(r))throw Error('invalid');await db.transaction('rw',db.inspections,db.readings,async()=>{const i=await db.inspections.get(r.inspectionId);if(!i||i.asset!==r.asset||i.serial!==r.serial||i.arrangement!==r.arrangement||i.date!==r.date)throw Error('parent');await db.readings.add(r)})}
export async function importSnapshot(s:unknown){if(!validSnapshot(s))throw Error('invalid backup');await db.transaction('rw',db.inspections,db.readings,async()=>{for(const i of s.inspections){const old=await db.inspections.get(i.id);if(old&&JSON.stringify(old)!==JSON.stringify(i))throw Error('conflicting inspection');if(!old)await db.inspections.add(i)}for(const r of s.readings){const old=await db.readings.get(r.id);if(old&&JSON.stringify(old)!==JSON.stringify(r))throw Error('conflicting reading');if(!old)await db.readings.add(r)}})}
export async function removeInspection(id:string){await db.transaction('rw',db.inspections,db.readings,async()=>{await db.readings.where('inspectionId').equals(id).delete();await db.inspections.delete(id)})}
