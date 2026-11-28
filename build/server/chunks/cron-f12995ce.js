import { d as db, e as encounters, a as statusHistory } from './index3-00b663af.js';
import { and, eq, lt, inArray, sql } from 'drizzle-orm';
import { cleanupExpiredRefreshTokens } from './auth-18662362.js';
import { e as emitQueueEvent } from './realtimeService-1524a541.js';

async function runEndOfDayCron() {
  const todayStr = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { timeZone: "Asia/Jakarta" });
  const today = new Date(todayStr);
  try {
    const cancelled = await db.update(encounters).set({ status: "Cancelled", updated_at: /* @__PURE__ */ new Date() }).where(
      and(
        eq(encounters.status, "Planned"),
        lt(encounters.created_at, today)
      )
    ).returning();
    const discontinued = await db.update(encounters).set({ status: "Discontinued", updated_at: /* @__PURE__ */ new Date() }).where(
      and(
        inArray(encounters.status, ["In Progress", "On Hold"]),
        lt(encounters.created_at, today)
      )
    ).returning();
    const updatedList = [...cancelled, ...discontinued];
    for (const enc of updatedList) {
      try {
        await db.update(statusHistory).set({ end_at: /* @__PURE__ */ new Date() }).where(
          and(
            eq(statusHistory.encounter_id, enc.id),
            sql`${statusHistory.end_at} IS NULL`
          )
        );
        await db.insert(statusHistory).values({
          encounter_id: enc.id,
          status: enc.status,
          start_at: /* @__PURE__ */ new Date()
        });
        emitQueueEvent("queue_updated", { id: enc.id, status: enc.status });
      } catch (histErr) {
        console.error(`[CRON] Error recording status history for ${enc.id}:`, histErr);
      }
    }
    const cleanedTokens = await cleanupExpiredRefreshTokens();
    console.log(`[CRON] End-of-day: ${cancelled.length} cancelled, ${discontinued.length} discontinued, ${cleanedTokens ? cleanedTokens.length || "expired" : 0} refresh tokens cleaned`);
    return {
      cancelledCount: cancelled.length,
      discontinuedCount: discontinued.length,
      totalProcessed: updatedList.length
    };
  } catch (error) {
    console.error("[CRON] Error running end-of-day cron:", error);
    throw error;
  }
}
if (process.env.ENABLE_CRON === "true") {
  setInterval(async () => {
    const now = new Date((/* @__PURE__ */ new Date()).toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
    if (now.getHours() === 0 && now.getMinutes() < 5) {
      await runEndOfDayCron();
    }
  }, 5 * 60 * 1e3);
  console.log("[CRON] End-of-day cron enabled");
}

export { runEndOfDayCron as r };
//# sourceMappingURL=cron-f12995ce.js.map
