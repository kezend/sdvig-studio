import assert from 'node:assert/strict';
import {findIntersections,surfacesOf} from '../reader-src/inspection.js';
export function checkContacts(prints,label){
 const pairs=findIntersections(surfacesOf(prints),1);
 assert.equal(pairs.length,0,label+' · '+pairs[0]?.join(' × '))
}
