import { j as json } from './index-d7f43214.js';
import { r as runEndOfDayCron } from './cron-f39ab142.js';
import './index3-3f721501.js';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import './auth-cbba9715.js';
import 'jose';
import 'argon2';
import 'node:crypto';
import './realtimeService-1524a541.js';
import './realtimeEventBus-093e17ac.js';

async function POST({ locals }) {
  if (!locals.user || locals.user.role !== "admin" && locals.user.role !== "kasir") {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const result = await runEndOfDayCron();
    return json({
      success: true,
      message: `End-of-day cron executed: ${result.cancelledCount} Planned encounters cancelled, ${result.discontinuedCount} In Progress/On Hold encounters discontinued.`,
      result
    });
  } catch (err) {
    return json({ error: err.message || "Failed to run cron" }, { status: 500 });
  }
}

export { POST };
//# sourceMappingURL=_server-bd6325ed.js.map
