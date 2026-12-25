import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db/index.js';
import { locations } from '$lib/server/db/schema.js';
import { asc } from 'drizzle-orm';

// GET /api/locations - list SATUSEHAT locations/rooms
export async function GET({ locals }) {
	if (!locals.user) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}
	const rows = await db
		.select({
			id: locations.id,
			code: locations.code,
			name: locations.name
		})
		.from(locations)
		.orderBy(asc(locations.code), asc(locations.name));

	return json({ locations: rows });
}
