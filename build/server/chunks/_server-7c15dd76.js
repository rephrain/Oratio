import { j as json } from './index-d7f43214.js';
import { r as runEndOfDayCron } from './cron-b8308578.js';
import './index3-efc7db37.js';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import './auth-f5c0f5db.js';
import 'jose';
import 'argon2';
import 'node:crypto';
import './realtimeService-1524a541.js';
import './realtimeEventBus-093e17ac.js';
import './satusehat-9041ae48.js';
import './shared-server-b7e48788.js';
import './constants-4f564993.js';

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
//# sourceMappingURL=_server-7c15dd76.js.map
