import { j as json } from './index-d7f43214.js';
import { d as db, C as doctorSuster, s as shifts } from './index3-00b663af.js';
import { eq, inArray } from 'drizzle-orm';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/pg-core';

async function GET({ locals }) {
  if (!locals.user) {
    return json({ error: "Not authenticated" }, { status: 401 });
  }
  try {
    if (locals.user.role === "suster") {
      const assignedDocs = await db.select({ doctor_id: doctorSuster.doctor_id }).from(doctorSuster).where(eq(doctorSuster.suster_id, locals.user.id));
      const doctorIds = assignedDocs.map((d) => d.doctor_id).filter(Boolean);
      if (doctorIds.length === 0) {
        return json({ data: [] });
      }
      const userShifts2 = await db.select().from(shifts).where(inArray(shifts.user_id, doctorIds));
      return json({ data: userShifts2 });
    }
    const userShifts = await db.select().from(shifts).where(eq(shifts.user_id, locals.user.id));
    return json({ data: userShifts });
  } catch (error) {
    console.error("[API] Error fetching shifts:", error);
    return json({ error: "Internal server error" }, { status: 500 });
  }
}

export { GET };
//# sourceMappingURL=_server-fd04d304.js.map
