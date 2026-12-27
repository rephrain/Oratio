import { j as json } from "../../../../chunks/index.js";
import { d as db, B as locations } from "../../../../chunks/index3.js";
import { asc } from "drizzle-orm";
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
export {
  GET
};
