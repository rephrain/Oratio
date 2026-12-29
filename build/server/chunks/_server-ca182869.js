import { j as json } from './index-d7f43214.js';
import { d as db, e as encounters, u as users, p as patients, s as shifts, a as payments } from './index3-b01dc992.js';
import { eq, sql, and } from 'drizzle-orm';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/pg-core';

function calcTrendPct(current, previous) {
  const curr = Number(current || 0);
  const prev = Number(previous || 0);
  if (prev === 0)
    return curr > 0 ? 100 : 0;
  return Math.round((curr - prev) / prev * 100);
}
async function getTableTrend(table) {
  const [row] = await db.select({
    current: sql`COUNT(*) FILTER (WHERE ${table.created_at} >= NOW() - INTERVAL '30 days')::int`,
    previous: sql`COUNT(*) FILTER (WHERE ${table.created_at} >= NOW() - INTERVAL '60 days' AND ${table.created_at} < NOW() - INTERVAL '30 days')::int`
  }).from(table);
  return calcTrendPct(row?.current, row?.previous);
}
async function GET({ locals }) {
  if (!locals.user) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const recentActivity = await db.select({
      id: encounters.id,
      status: encounters.status,
      updated_at: encounters.updated_at,
      doctor_name: users.name,
      doctor_code: users.doctor_code,
      role: users.role,
      patient_name: patients.nama_lengkap
    }).from(encounters).leftJoin(users, eq(encounters.doctor_id, users.id)).leftJoin(patients, eq(encounters.patient_id, patients.id)).orderBy(sql`${encounters.updated_at} DESC`).limit(5);
    const formattedActivity = recentActivity.map((act) => {
      let actionDesc = "Record updated";
      if (act.status === "Arrived" || act.status === "Planned")
        actionDesc = "Patient Checked In";
      if (act.status === "In Progress")
        actionDesc = "Consultation Started";
      if (act.status === "Completed" || act.status === "Discharged")
        actionDesc = "Consultation Finished";
      return {
        user_name: act.doctor_name || "System",
        user_initials: act.doctor_name ? act.doctor_name.replace("Dr. ", "").substring(0, 2).toUpperCase() : "SYS",
        role: act.role === "dokter" ? "Doctor" : act.role === "kasir" ? "Cashier" : "Admin",
        action: actionDesc,
        status: act.status,
        timestamp: act.updated_at,
        active: act.status === "In Progress"
      };
    });
    const now = /* @__PURE__ */ new Date();
    const options = { timeZone: "Asia/Jakarta" };
    const jakartaTime = new Date(now.toLocaleString("en-US", options));
    const dayOfWeek = jakartaTime.getDay();
    const currentTime = jakartaTime.getHours().toString().padStart(2, "0") + ":" + jakartaTime.getMinutes().toString().padStart(2, "0") + ":00";
    const activeShiftsQuery = await db.select({
      user_name: users.name,
      user_code: users.doctor_code,
      start_time: shifts.start_time,
      end_time: shifts.end_time
    }).from(shifts).innerJoin(users, eq(shifts.user_id, users.id)).where(
      and(
        eq(shifts.day_of_week, dayOfWeek),
        sql`${shifts.start_time} <= ${currentTime}`,
        sql`${shifts.end_time} >= ${currentTime}`
      )
    );
    const onShiftNow = activeShiftsQuery.map((shift) => ({
      name: shift.user_name,
      initials: shift.user_name.replace("Dr. ", "").substring(0, 2).toUpperCase(),
      room: "General Room",
      // fallback as no room concept
      code: shift.user_code
    }));
    const [usersTrend, encountersTrend, patientsTrend, paymentsTrend] = await Promise.all([
      getTableTrend(users),
      getTableTrend(encounters),
      getTableTrend(patients),
      getTableTrend(payments)
    ]);
    return json({
      recentActivity: formattedActivity,
      onShiftNow,
      trends: {
        users: usersTrend,
        encounters: encountersTrend,
        patients: patientsTrend,
        payments: paymentsTrend
      }
    });
  } catch (err) {
    console.error("Dashboard API error:", err);
    return json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export { GET };
//# sourceMappingURL=_server-ca182869.js.map
