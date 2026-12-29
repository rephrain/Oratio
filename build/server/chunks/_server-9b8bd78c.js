import { j as json } from './index-d7f43214.js';
import { m as searchKFA } from './satusehat-b050d1fc.js';
import './shared-server-b7e48788.js';
import './index3-b01dc992.js';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import './constants-4f564993.js';

async function GET({ url }) {
  const query = url.searchParams.get("query") || "";
  const page = parseInt(url.searchParams.get("page") || "1");
  const size = parseInt(url.searchParams.get("size") || "10");
  if (!query || query.length < 2) {
    return json({ results: [] });
  }
  try {
    const merkType = url.searchParams.get("merkType");
    const results = await searchKFA(query, page, size, merkType);
    return json({ results });
  } catch (error) {
    console.error("KFA search error:", error);
    return json({ error: error.message, results: [] }, { status: 500 });
  }
}

export { GET };
//# sourceMappingURL=_server-9b8bd78c.js.map
