import { j as json } from './index-d7f43214.js';
import { d as db, l as locations } from './index3-b01dc992.js';
import { asc } from 'drizzle-orm';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/pg-core';

async function GET({ locals }) {
  if (!locals.user) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await db.select({
    id: locations.id,
    code: locations.code,
    name: locations.name
  }).from(locations).orderBy(asc(locations.code), asc(locations.name));
  return json({ locations: rows });
}

export { GET };
//# sourceMappingURL=_server-a443f988.js.map
