import { db } from '$lib/server/db/index.js';
import { satusehatDentalCodes } from '$lib/server/db/schema.js';

const S = 'http://snomed.info/sct';
const C = 'http://terminology.kemkes.go.id/CodeSystem/clinical-term';

const TEETH = {
	'11': '422653006', '12': '424877001', '13': '860767006', '14': '57826002', '15': '36492000',
	'16': '865995000', '17': '863902006', '18': '68085002',
	'21': '424399000', '22': '423185002', '23': '860780009', '24': '61897004', '25': '23226009',
	'26': '865988009', '27': '863901004', '28': '87704003',
	'31': '425106001', '32': '423331005', '33': '860782001', '34': '2400006', '35': '24573005',
	'36': '866006002', '37': '863898000', '38': '74344005',
	'41': '424575004', '42': '423937004', '43': '860785004', '44': '80140008', '45': '8873007',
	'46': '866005003', '47': '863899008', '48': '38994002',
	'51': '88824007', '52': '65624003', '53': '30618001', '54': '17505006', '55': '27855007',
	'61': '51678005', '62': '43622005', '63': '73937000', '64': '45234009', '65': '51943008',
	'71': '89552004', '72': '14770005', '73': '43281008', '74': '38896004', '75': '49330006',
	'81': '67834006', '82': '22445006', '83': '6062009', '84': '58646007', '85': '61868007'
};

const QUAD = {
	'1': ['permanent', 'maxillary', 'right'],
	'2': ['permanent', 'maxillary', 'left'],
	'3': ['permanent', 'mandibular', 'left'],
	'4': ['permanent', 'mandibular', 'right'],
	'5': ['deciduous', 'maxillary', 'right'],
	'6': ['deciduous', 'maxillary', 'left'],
	'7': ['deciduous', 'mandibular', 'left'],
	'8': ['deciduous', 'mandibular', 'right']
};

const PERM = ['', 'central incisor', 'lateral incisor', 'canine', 'first premolar', 'second premolar', 'first molar', 'second molar', 'third molar'];
const DECI = ['', 'central incisor', 'lateral incisor', 'canine', 'first molar', 'second molar'];

function toothDisplay(n) {
	const [d, j, s] = QUAD[n[0]];
	const idx = Number(n[1]);
	const name = d === 'permanent' ? PERM[idx] : DECI[idx];
	return `Structure of ${d} ${j} ${s} ${name} tooth`;
}

const add = (cat, list) => list.map(([local_value, system, code, display]) => ({
	category: cat,
	local_value,
	system,
	code,
	display
}));

export const DENTAL_CODES = [
	...Object.entries(TEETH).map(([n, code]) => ({
		category: 'tooth',
		local_value: n,
		system: S,
		code,
		display: toothDisplay(n)
	})),
	...add('surface', [
		['M', S, '710099007', 'Mesial'],
		['O', S, '257885003', 'Occlusion-action'],
		['D', S, '46053002', 'Distal'],
		['B', S, '302990001', 'Buccalis'],
		['L', S, '255579002', 'Palatal-lingual']
	]),
	...add('keadaan', [
		['sou', S, '162005007', 'No tooth problem'],
		['non', C, 'OV000090', 'Gigi tidak ada/ tidak diketahui'],
		['une', S, '278658009', 'Tooth Unerupted'],
		['pre', S, '278660006', 'Tooth partially erupted'],
		['imv', S, '129263008', 'Impacted tooth'],
		['ano', C, 'OV000091', 'Anomali'],
		['dia', S, '734009000', 'Diastema of teeth'],
		['att', S, '53963006', 'Excessive attrition of teeth'],
		['abr', S, '47222000', 'Friction injury of tooth'],
		['car', S, '80967001', 'Dental caries'],
		['cfr', S, '278590005', 'Fractured dental crown'],
		['nvt', C, 'OV000092', 'Gigi Non-Vital'],
		['rrx', C, 'OV000093', 'Sisa Akar'],
		['mis', S, '234948008', 'Tooth absent'],
		['prs', S, '278661005', 'Tooth present'],
		['nin', S, '307084006', 'Unable to process information'],
		['eru', S, '397797004', 'Tooth erupted'],
		['rrx_en', S, '66569006', 'Retained dental root'],
		['ppx', S, '272305001', 'Dentine pin'],
		['rex', S, '70931000', 'Pathological resorption of tooth'],
		['dex', S, '57602001', 'Denticles'],
		['dix', S, '35452009', 'Dilaceration of tooth'],
		['frx', S, '109683005', 'Fracture of dental root'],
		['cav', S, '287451003', 'Tooth cavity drilled and filled'],
		['app', S, '39273001', 'Apical periodontitis'],
		['cal', S, '17552000', 'Dental calculus'],
		['ero', S, '82212003', 'Erosion of teeth'],
		['Flu', S, '30265004', 'Dental fluorosis'],
		['map', S, '252283005', 'Marginal periodontitis'],
		['pex', S, '716296001', 'Perforation of dental restoration'],
		['M.ver', S, '699457000', 'Mesial inclination of tooth'],
		['D.ver', S, '699651005', 'Distal inclination of tooth'],
		['V.ver', S, '109498002', 'Tooth in buccoversion'],
		['L.ver', S, '109499005', 'Tooth in linguoversion'],
		['P.ver', C, 'OV000103', 'Palatoversion'],
		['ML.ver', C, 'OV000104', 'Mesiolinguoversion'],
		['MP.ver', C, 'OV000105', 'Mesiopalatoversion'],
		['DL.ver', C, 'OV000106', 'Distolabioversion'],
		['DV.ver', C, 'OV000107', 'Distovestibuloversion'],
		['DP.ver', C, 'OV000108', 'Distopalatoversion'],
		['spl', S, '272274004', 'Occlusal appliance']
	]),
	...add('bahan_restorasi', [
		['amf', S, '256447001', 'Amalgam (silver) dental filling material'],
		['gif', S, '256454007', 'Glass-ionomer dental material'],
		['cof', S, '256452006', 'Composite dental filling material'],
		['fis', S, '256455008', 'Fissure sealant material'],
		['gif_fill', S, '278557005', 'Dental glass-ionomer filling present'],
		['cef', S, '261253002', 'Ceramic'],
		['tcf', S, '733965001', 'Malleable tooth colored material'],
		['uif', C, 'OV000114', 'unidentified filing'],
		['acr', S, '256511000', 'Acrylic dental material'],
		['Full Metal', C, 'OV000115', 'Full Metal Dental Material'],
		['Non-precious metal', C, 'OV000116', 'Non-precious Metal Dental Material'],
		['Gold Metal', C, 'OV000117', 'Gold Metal Dental Material'],
		['Gold', S, '256496006', 'Gold alloy'],
		['Metal Porcelain', S, '256485003', 'Porcelain bonded to metal foil'],
		['rfx', S, '256532008', 'Root canal filling material'],
		['Porcelain', S, '256480008', 'Dental porcelain material'],
		['Ceramic', S, '261253002', 'Ceramic']
	]),
	...add('restorasi', [
		['fmc', S, '468240009', 'Dental crown, metal'],
		['poc', S, '468254001', 'Dental crown, ceramic'],
		['mpc', S, '468778007', 'Metal dental crown with ceramic coating'],
		['gmc', S, '272291000', 'Full gold crown'],
		['rct', S, '706370006', 'Root canal post'],
		['ipx', S, '468993001', 'Dental implant system'],
		['meb', C, 'OV000094', 'Metal Bridge'],
		['pob', C, 'OV000095', 'Porcelain Bridge'],
		['pon', S, '260930001', 'Pontic'],
		['abu', S, '707144009', 'Finding of condition of abutment tooth'],
		['inl', S, '272287005', 'Inlay dental restoration'],
		['onl', S, '277487004', 'Onlay dental restoration'],
		['Crown', S, '272289008', 'Crown'],
		['Bridge', S, '272299003', 'Bridge - dental'],
		['Dental Veener', S, '278553009', 'Dental veneer present'],
		['Dental Filling', S, '278550007', 'Dental filling present']
	]),
	...add('bahan_protesa', [
		['acr', S, '256511000', 'Acrylic dental material'],
		['Bahan Metal Protesa', S, '256525004', 'Maxillofacial prosthesis or appliance material - metal'],
		['Bahan Polycarbonat Protesa', S, '256504004', 'Polycarbonate dental material']
	]),
	...add('protesa', [
		['prd', S, '272256008', 'Partial denture'],
		['fld', S, '272253000', 'Full/full dentures'],
		['cla', S, '706359004', 'Denture clasp'],
		['fud', S, '272254006', 'Complete upper denture'],
		['pld', S, '278428009', 'Partial lower denture'],
		['pud', S, '278426008', 'Partial upper denture'],
		['hld', C, 'OV000109', 'Hybrid Lower Denture'],
		['hud', C, 'OV000110', 'Hybrid Upper Denture']
	]),
	...add('occlusion', [
		['Normal Bite', S, '278683009', 'No malocclusion'],
		['Cross Bite', S, '109495004', 'Crossbite'],
		['Steep Bite', S, '60476005', 'Deep overbite'],
		['dio', S, '49827005', 'Disto-occlusion of teeth'],
		['dis', S, '405258007', 'Displacement of tooth'],
		['ebt', S, '110321001', 'Edge to edge occlusion of teeth'],
		['hbt', S, '70305005', 'Horizontal overbite'],
		['meo', S, '110322008', 'Mesial step occlusion of primary dentition'],
		['mig', S, '50033000', 'Tooth migration, function'],
		['obt', S, '35580009', 'Open bite'],
		['rbt', S, '235088005', 'Reverse overjet'],
		['rot', S, '380890000', 'Rotation of tooth'],
		['sbt', S, '23234003', 'Vertical overbite'],
		['spa', S, '734008008', 'Spacing of teeth'],
		['til', C, 'OV000111', 'Tilted Tooth']
	]),
	...add('torus_palatinus', [
		['Tidak Ada', C, 'OV000074', 'Tidak ada Torus Palatinus'],
		['Kecil', C, 'OV000075', 'Torus Palatinus Kecil'],
		['Sedang', C, 'OV000076', 'Torus Palatinus Sedang'],
		['Besar', C, 'OV000077', 'Torus Palatinus Besar'],
		['Multiple', C, 'OV000078', 'Multiple Torus Palatinus']
	]),
	...add('torus_mandibularis', [
		['Tidak Ada', C, 'OV000079', 'Tidak ada Torus Mandibularis'],
		['Sisi Kiri', C, 'OV000080', 'Torus Mandibularis Sisi Kiri'],
		['Sisi Kanan', C, 'OV000081', 'Torus Mandibularis Sisi Kanan'],
		['Kedua Sisi', C, 'OV000082', 'Torus Mandibularis pada Kedua Sisi']
	]),
	...add('palatum', [
		['Dalam', C, 'OV000083', 'Palatum Dalam'],
		['Sedang', C, 'OV000084', 'Palatum Sedang'],
		['Rendah', C, 'OV000085', 'Palatum Rendah']
	]),
	...add('debris_score', [
		['1', C, 'OV000097', 'Terdapat debris pada 1/3 permukaan servikal gigi atau dijumpai stain ekstrinsik'],
		['2', C, 'OV000098', 'Terdapat debris pada 1/3 - 2/3 permukaan gigi'],
		['3', C, 'OV000099', 'Terdapat debris pada > 2/3 permukaan gigi']
	]),
	...add('calculus_score', [
		['1', C, 'OV000100', 'Terdapat kalkulus supragingiva pada 1/3 permukaan servikal gigi tanpa kalkulus subgingiva'],
		['2', C, 'OV000101', 'Terdapat kalkulus supragingiva pada 1/3 - 2/3 permukaan gigi dan/atau terdapat kalkulus subgingiva berupa titik-titik yang tidak melingkari leher gigi'],
		['3', C, 'OV000102', 'Terdapat kalkulus supragingiva pada > 2/3 permukaan gigi dan/atau terdapat kalkulus subgingiva yang melingkari leher gigi']
	])
];

const codeCache = new Map();
let seededOnce = false;

function keyFor(category, localValue) {
	return `${category}::${localValue}`;
}

for (const row of DENTAL_CODES) {
	codeCache.set(keyFor(row.category, row.local_value), {
		system: row.system,
		code: row.code,
		display: row.display
	});
}

/**
 * Idempotently seed satusehat_dental_codes and refresh in-memory lookup cache.
 */
export async function ensureDentalCodesSeeded() {
	if (!seededOnce) {
		await db.insert(satusehatDentalCodes)
			.values(DENTAL_CODES)
			.onConflictDoNothing();
		seededOnce = true;
	}
}

/**
 * Look up a SATUSEHAT dental coding entry by (category, local_value).
 */
export async function lookupDentalCode(category, localValue) {
	if (!category || localValue === undefined || localValue === null || localValue === '') {
		return null;
	}
	await ensureDentalCodesSeeded();
	const cached = codeCache.get(keyFor(category, String(localValue)));
	if (cached) return cached;

	const rows = await db.select().from(satusehatDentalCodes);
	for (const r of rows) {
		codeCache.set(keyFor(r.category, r.local_value), {
			system: r.system,
			code: r.code,
			display: r.display
		});
	}
	return codeCache.get(keyFor(category, String(localValue))) || null;
}
