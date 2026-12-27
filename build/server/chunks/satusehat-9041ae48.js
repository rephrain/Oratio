import { b as private_env } from './shared-server-b7e48788.js';
import { d as db, p as patients, e as encounters, c as patientAllergy, u as users, t as terminologyMaster, l as locations, a as statusHistory, f as encounterOdontograms, o as odontogramTeeth, g as odontogramDiagnoses, h as odontogramProcedures, i as encounterDiagnoses, j as encounterProcedures, k as encounterReferrals, m as patientDiseaseHistory, n as encounterPrescriptions, q as patientMedication, v as odontogramSurfaces, w as odontogramRestorations, x as encounterEducation, y as satusehatDentalCodes, z as satusehatObservations } from './index3-efc7db37.js';
import { eq, and, isNotNull, desc, isNull, inArray, asc } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import { D as DIAGNOSIS_ROLES, E as EDUCATION_CODES, F as FOLLOW_UP_CODES, m as mapUomToOrderableDrugForm, O as ORDERABLE_DRUG_FORM_MAP, a as ORDERABLE_DRUG_FORM_SYSTEM } from './constants-4f564993.js';

const S = "http://snomed.info/sct";
const C = "http://terminology.kemkes.go.id/CodeSystem/clinical-term";
const TEETH = {
  "11": "422653006",
  "12": "424877001",
  "13": "860767006",
  "14": "57826002",
  "15": "36492000",
  "16": "865995000",
  "17": "863902006",
  "18": "68085002",
  "21": "424399000",
  "22": "423185002",
  "23": "860780009",
  "24": "61897004",
  "25": "23226009",
  "26": "865988009",
  "27": "863901004",
  "28": "87704003",
  "31": "425106001",
  "32": "423331005",
  "33": "860782001",
  "34": "2400006",
  "35": "24573005",
  "36": "866006002",
  "37": "863898000",
  "38": "74344005",
  "41": "424575004",
  "42": "423937004",
  "43": "860785004",
  "44": "80140008",
  "45": "8873007",
  "46": "866005003",
  "47": "863899008",
  "48": "38994002",
  "51": "88824007",
  "52": "65624003",
  "53": "30618001",
  "54": "17505006",
  "55": "27855007",
  "61": "51678005",
  "62": "43622005",
  "63": "73937000",
  "64": "45234009",
  "65": "51943008",
  "71": "89552004",
  "72": "14770005",
  "73": "43281008",
  "74": "38896004",
  "75": "49330006",
  "81": "67834006",
  "82": "22445006",
  "83": "6062009",
  "84": "58646007",
  "85": "61868007"
};
const QUAD = {
  "1": ["permanent", "maxillary", "right"],
  "2": ["permanent", "maxillary", "left"],
  "3": ["permanent", "mandibular", "left"],
  "4": ["permanent", "mandibular", "right"],
  "5": ["deciduous", "maxillary", "right"],
  "6": ["deciduous", "maxillary", "left"],
  "7": ["deciduous", "mandibular", "left"],
  "8": ["deciduous", "mandibular", "right"]
};
const PERM = ["", "central incisor", "lateral incisor", "canine", "first premolar", "second premolar", "first molar", "second molar", "third molar"];
const DECI = ["", "central incisor", "lateral incisor", "canine", "first molar", "second molar"];
function toothDisplay(n) {
  const [d, j, s] = QUAD[n[0]];
  const idx = Number(n[1]);
  const name = d === "permanent" ? PERM[idx] : DECI[idx];
  return `Structure of ${d} ${j} ${s} ${name} tooth`;
}
const add = (cat, list) => list.map(([local_value, system, code, display]) => ({
  category: cat,
  local_value,
  system,
  code,
  display
}));
const DENTAL_CODES = [
  ...Object.entries(TEETH).map(([n, code]) => ({
    category: "tooth",
    local_value: n,
    system: S,
    code,
    display: toothDisplay(n)
  })),
  ...add("surface", [
    ["M", S, "710099007", "Mesial"],
    ["O", S, "257885003", "Occlusion-action"],
    ["D", S, "46053002", "Distal"],
    ["B", S, "302990001", "Buccalis"],
    ["L", S, "255579002", "Palatal-lingual"]
  ]),
  ...add("keadaan", [
    ["sou", S, "162005007", "No tooth problem"],
    ["non", C, "OV000090", "Gigi tidak ada/ tidak diketahui"],
    ["une", S, "278658009", "Tooth Unerupted"],
    ["pre", S, "278660006", "Tooth partially erupted"],
    ["imv", S, "129263008", "Impacted tooth"],
    ["ano", C, "OV000091", "Anomali"],
    ["dia", S, "734009000", "Diastema of teeth"],
    ["att", S, "53963006", "Excessive attrition of teeth"],
    ["abr", S, "47222000", "Friction injury of tooth"],
    ["car", S, "80967001", "Dental caries"],
    ["cfr", S, "278590005", "Fractured dental crown"],
    ["nvt", C, "OV000092", "Gigi Non-Vital"],
    ["rrx", C, "OV000093", "Sisa Akar"],
    ["mis", S, "234948008", "Tooth absent"],
    ["prs", S, "278661005", "Tooth present"],
    ["nin", S, "307084006", "Unable to process information"],
    ["eru", S, "397797004", "Tooth erupted"],
    ["rrx_en", S, "66569006", "Retained dental root"],
    ["ppx", S, "272305001", "Dentine pin"],
    ["rex", S, "70931000", "Pathological resorption of tooth"],
    ["dex", S, "57602001", "Denticles"],
    ["dix", S, "35452009", "Dilaceration of tooth"],
    ["frx", S, "109683005", "Fracture of dental root"],
    ["cav", S, "287451003", "Tooth cavity drilled and filled"],
    ["app", S, "39273001", "Apical periodontitis"],
    ["cal", S, "17552000", "Dental calculus"],
    ["ero", S, "82212003", "Erosion of teeth"],
    ["Flu", S, "30265004", "Dental fluorosis"],
    ["map", S, "252283005", "Marginal periodontitis"],
    ["pex", S, "716296001", "Perforation of dental restoration"],
    ["M.ver", S, "699457000", "Mesial inclination of tooth"],
    ["D.ver", S, "699651005", "Distal inclination of tooth"],
    ["V.ver", S, "109498002", "Tooth in buccoversion"],
    ["L.ver", S, "109499005", "Tooth in linguoversion"],
    ["P.ver", C, "OV000103", "Palatoversion"],
    ["ML.ver", C, "OV000104", "Mesiolinguoversion"],
    ["MP.ver", C, "OV000105", "Mesiopalatoversion"],
    ["DL.ver", C, "OV000106", "Distolabioversion"],
    ["DV.ver", C, "OV000107", "Distovestibuloversion"],
    ["DP.ver", C, "OV000108", "Distopalatoversion"],
    ["spl", S, "272274004", "Occlusal appliance"]
  ]),
  ...add("bahan_restorasi", [
    ["amf", S, "256447001", "Amalgam (silver) dental filling material"],
    ["gif", S, "256454007", "Glass-ionomer dental material"],
    ["cof", S, "256452006", "Composite dental filling material"],
    ["fis", S, "256455008", "Fissure sealant material"],
    ["gif_fill", S, "278557005", "Dental glass-ionomer filling present"],
    ["cef", S, "261253002", "Ceramic"],
    ["tcf", S, "733965001", "Malleable tooth colored material"],
    ["uif", C, "OV000114", "unidentified filing"],
    ["acr", S, "256511000", "Acrylic dental material"],
    ["Full Metal", C, "OV000115", "Full Metal Dental Material"],
    ["Non-precious metal", C, "OV000116", "Non-precious Metal Dental Material"],
    ["Gold Metal", C, "OV000117", "Gold Metal Dental Material"],
    ["Gold", S, "256496006", "Gold alloy"],
    ["Metal Porcelain", S, "256485003", "Porcelain bonded to metal foil"],
    ["rfx", S, "256532008", "Root canal filling material"],
    ["Porcelain", S, "256480008", "Dental porcelain material"],
    ["Ceramic", S, "261253002", "Ceramic"]
  ]),
  ...add("restorasi", [
    ["fmc", S, "468240009", "Dental crown, metal"],
    ["poc", S, "468254001", "Dental crown, ceramic"],
    ["mpc", S, "468778007", "Metal dental crown with ceramic coating"],
    ["gmc", S, "272291000", "Full gold crown"],
    ["rct", S, "706370006", "Root canal post"],
    ["ipx", S, "468993001", "Dental implant system"],
    ["meb", C, "OV000094", "Metal Bridge"],
    ["pob", C, "OV000095", "Porcelain Bridge"],
    ["pon", S, "260930001", "Pontic"],
    ["abu", S, "707144009", "Finding of condition of abutment tooth"],
    ["inl", S, "272287005", "Inlay dental restoration"],
    ["onl", S, "277487004", "Onlay dental restoration"],
    ["Crown", S, "272289008", "Crown"],
    ["Bridge", S, "272299003", "Bridge - dental"],
    ["Dental Veener", S, "278553009", "Dental veneer present"],
    ["Dental Filling", S, "278550007", "Dental filling present"]
  ]),
  ...add("bahan_protesa", [
    ["acr", S, "256511000", "Acrylic dental material"],
    ["Bahan Metal Protesa", S, "256525004", "Maxillofacial prosthesis or appliance material - metal"],
    ["Bahan Polycarbonat Protesa", S, "256504004", "Polycarbonate dental material"]
  ]),
  ...add("protesa", [
    ["prd", S, "272256008", "Partial denture"],
    ["fld", S, "272253000", "Full/full dentures"],
    ["cla", S, "706359004", "Denture clasp"],
    ["fud", S, "272254006", "Complete upper denture"],
    ["pld", S, "278428009", "Partial lower denture"],
    ["pud", S, "278426008", "Partial upper denture"],
    ["hld", C, "OV000109", "Hybrid Lower Denture"],
    ["hud", C, "OV000110", "Hybrid Upper Denture"]
  ]),
  ...add("occlusion", [
    ["Normal Bite", S, "278683009", "No malocclusion"],
    ["Cross Bite", S, "109495004", "Crossbite"],
    ["Steep Bite", S, "60476005", "Deep overbite"],
    ["dio", S, "49827005", "Disto-occlusion of teeth"],
    ["dis", S, "405258007", "Displacement of tooth"],
    ["ebt", S, "110321001", "Edge to edge occlusion of teeth"],
    ["hbt", S, "70305005", "Horizontal overbite"],
    ["meo", S, "110322008", "Mesial step occlusion of primary dentition"],
    ["mig", S, "50033000", "Tooth migration, function"],
    ["obt", S, "35580009", "Open bite"],
    ["rbt", S, "235088005", "Reverse overjet"],
    ["rot", S, "380890000", "Rotation of tooth"],
    ["sbt", S, "23234003", "Vertical overbite"],
    ["spa", S, "734008008", "Spacing of teeth"],
    ["til", C, "OV000111", "Tilted Tooth"]
  ]),
  ...add("torus_palatinus", [
    ["Tidak Ada", C, "OV000074", "Tidak ada Torus Palatinus"],
    ["Kecil", C, "OV000075", "Torus Palatinus Kecil"],
    ["Sedang", C, "OV000076", "Torus Palatinus Sedang"],
    ["Besar", C, "OV000077", "Torus Palatinus Besar"],
    ["Multiple", C, "OV000078", "Multiple Torus Palatinus"]
  ]),
  ...add("torus_mandibularis", [
    ["Tidak Ada", C, "OV000079", "Tidak ada Torus Mandibularis"],
    ["Sisi Kiri", C, "OV000080", "Torus Mandibularis Sisi Kiri"],
    ["Sisi Kanan", C, "OV000081", "Torus Mandibularis Sisi Kanan"],
    ["Kedua Sisi", C, "OV000082", "Torus Mandibularis pada Kedua Sisi"]
  ]),
  ...add("palatum", [
    ["Dalam", C, "OV000083", "Palatum Dalam"],
    ["Sedang", C, "OV000084", "Palatum Sedang"],
    ["Rendah", C, "OV000085", "Palatum Rendah"]
  ]),
  ...add("debris_score", [
    ["1", C, "OV000097", "Terdapat debris pada 1/3 permukaan servikal gigi atau dijumpai stain ekstrinsik"],
    ["2", C, "OV000098", "Terdapat debris pada 1/3 - 2/3 permukaan gigi"],
    ["3", C, "OV000099", "Terdapat debris pada > 2/3 permukaan gigi"]
  ]),
  ...add("calculus_score", [
    ["1", C, "OV000100", "Terdapat kalkulus supragingiva pada 1/3 permukaan servikal gigi tanpa kalkulus subgingiva"],
    ["2", C, "OV000101", "Terdapat kalkulus supragingiva pada 1/3 - 2/3 permukaan gigi dan/atau terdapat kalkulus subgingiva berupa titik-titik yang tidak melingkari leher gigi"],
    ["3", C, "OV000102", "Terdapat kalkulus supragingiva pada > 2/3 permukaan gigi dan/atau terdapat kalkulus subgingiva yang melingkari leher gigi"]
  ])
];
const codeCache = /* @__PURE__ */ new Map();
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
async function ensureDentalCodesSeeded() {
  if (!seededOnce) {
    await db.insert(satusehatDentalCodes).values(DENTAL_CODES).onConflictDoNothing();
    seededOnce = true;
  }
}
async function lookupDentalCode(category, localValue) {
  if (!category || localValue === void 0 || localValue === null || localValue === "") {
    return null;
  }
  await ensureDentalCodesSeeded();
  const cached = codeCache.get(keyFor(category, String(localValue)));
  if (cached)
    return cached;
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
const SATUSEHAT_CLIENT_ID = private_env.SATUSEHAT_CLIENT_ID;
const SATUSEHAT_CLIENT_SECRET = private_env.SATUSEHAT_CLIENT_SECRET;
const SATUSEHAT_ENV = private_env.SATUSEHAT_ENV;
const SATUSEHAT_ORG_ID = private_env.SATUSEHAT_ORG_ID;
const SATUSEHAT_CONFIG = {
  staging: {
    base_url: "https://api-satusehat-stg.dto.kemkes.go.id/fhir-r4/v1",
    auth_url: "https://api-satusehat-stg.dto.kemkes.go.id/oauth2/v1/accesstoken",
    kfa_url: "https://api-satusehat-stg.dto.kemkes.go.id/kfa-v2/products/all",
    consent_url: "https://api-satusehat-stg.dto.kemkes.go.id/consent/v1"
  },
  production: {
    base_url: "https://api-satusehat.kemkes.go.id/fhir-r4/v1",
    auth_url: "https://api-satusehat.kemkes.go.id/oauth2/v1/accesstoken",
    kfa_url: "https://api-satusehat.kemkes.go.id/kfa-v2/products/all",
    consent_url: "https://api-satusehat.kemkes.go.id/consent/v1"
  }
};
let cachedToken = null;
let tokenExpiry = 0;
function getEnv() {
  return SATUSEHAT_ENV || "staging";
}
function getConfig() {
  return SATUSEHAT_CONFIG[getEnv()] || SATUSEHAT_CONFIG.staging;
}
function validateEnv() {
  if (!SATUSEHAT_CLIENT_ID || !SATUSEHAT_CLIENT_SECRET) {
    throw new Error("SATUSEHAT env variables are missing");
  }
}
async function getToken(forceRefresh = false) {
  if (!forceRefresh && cachedToken && Date.now() < tokenExpiry) {
    return cachedToken;
  }
  validateEnv();
  const config = getConfig();
  const url = `${config.auth_url}?grant_type=client_credentials`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: SATUSEHAT_CLIENT_ID,
        client_secret: SATUSEHAT_CLIENT_SECRET
      })
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`SatuSehat auth failed: ${res.status} - ${text}`);
    }
    const data = await res.json();
    cachedToken = data.access_token;
    const expiresInSec = Number(data.expires_in) || 3600;
    tokenExpiry = Date.now() + Math.max(expiresInSec - 60, 60) * 1e3;
    return cachedToken;
  } catch (error) {
    console.error("SatuSehat token error:", error);
    throw error;
  }
}
async function refreshSatusehatToken() {
  if (!SATUSEHAT_CLIENT_ID || !SATUSEHAT_CLIENT_SECRET) {
    return null;
  }
  return getToken(true);
}
async function searchKFA(keyword, page = 1, size = 10, merkType = null) {
  const token = await getToken();
  const config = getConfig();
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
    product_type: "farmasi",
    keyword
  });
  const res = await fetch(`${config.kfa_url}?${params}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`KFA search failed: ${res.status} - ${text}`);
  }
  const data = await res.json();
  const items = data?.items?.data || [];
  if (merkType === "unknown") {
    const templates = items.map((item) => {
      const template = item.prodct_template || item.product_template;
      if (!template)
        return null;
      return {
        code: template.kfa_code,
        display: template.name,
        product_name: template.name,
        dosage_form: item.dosage_form?.name || "",
        uom: item.uom?.name || "",
        kfa_code: template.kfa_code
      };
    }).filter((t) => t && String(t.kfa_code).startsWith("92"));
    const seen = /* @__PURE__ */ new Set();
    return templates.filter((t) => {
      if (seen.has(t.kfa_code))
        return false;
      seen.add(t.kfa_code);
      return true;
    });
  } else if (merkType === "known") {
    return items.map((item) => ({
      code: item.kfa_code,
      display: item.name,
      product_name: item.name,
      dosage_form: item.dosage_form?.name || "",
      uom: item.uom?.name || "",
      kfa_code: item.kfa_code
    })).filter((item) => String(item.kfa_code).startsWith("93"));
  }
  return items.map((item) => {
    const isUnknown = String(item.kfa_code).startsWith("92");
    const template = item.prodct_template || item.product_template;
    const name = isUnknown && template ? template.name : item.name;
    const code = isUnknown && template ? template.kfa_code : item.kfa_code;
    return {
      code,
      display: name,
      product_name: name,
      dosage_form: item.dosage_form?.name || "",
      uom: item.uom?.name || "",
      kfa_code: item.kfa_code
    };
  });
}
function getBaseUrl() {
  return getConfig().base_url;
}
function extractIhsNumber(bundle) {
  const resource = bundle?.entry?.[0]?.resource;
  if (!resource)
    return null;
  if (resource.id)
    return String(resource.id);
  const ihsIdentifier = resource.identifier?.find(
    (id) => id?.system?.includes("ihs-number")
  );
  return ihsIdentifier?.value ? String(ihsIdentifier.value) : null;
}
async function fetchPatientBundle(baseUrl, token, params) {
  const res = await fetch(`${baseUrl}/Patient?${params.toString()}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    }
  });
  if (!res.ok) {
    throw new Error(`SatuSehat Patient search failed: ${res.status}`);
  }
  return res.json();
}
async function searchPatientIhsNumber(patient) {
  if (!patient)
    return { status: "error", ihsNumber: null, match: null };
  const nik = patient.nik ? String(patient.nik).trim() : "";
  if (!/^\d{16}$/.test(nik))
    return { status: "error", ihsNumber: null, match: null };
  const token = await getToken();
  const baseUrl = getBaseUrl();
  const params = new URLSearchParams({ identifier: `https://fhir.kemkes.go.id/id/nik|${nik}` });
  const bundle = await fetchPatientBundle(baseUrl, token, params);
  const entries = Array.isArray(bundle?.entry) ? bundle.entry : [];
  const matchCount = Number.isFinite(Number(bundle?.total)) ? Number(bundle.total) : entries.length;
  if (matchCount === 0)
    return { status: "not_found", ihsNumber: null, match: null };
  if (matchCount !== 1 || entries.length !== 1)
    return { status: "ambiguous", ihsNumber: null, match: null };
  const resource = entries[0]?.resource;
  const ihsNumber = resource?.id ? String(resource.id) : extractIhsNumber(bundle);
  if (!ihsNumber)
    return { status: "error", ihsNumber: null, match: null };
  return {
    status: "found",
    ihsNumber,
    match: {
      name: resource?.name?.[0]?.text || resource?.name?.[0]?.given?.join(" ") || "",
      birthDate: resource?.birthDate || null,
      gender: resource?.gender || null
    }
  };
}
const TERMINOLOGY_SYSTEM_URIS = {
  SNOMED: "http://snomed.info/sct",
  KFA: "http://sys-ids.kemkes.go.id/kfa",
  "ICD-10": "http://hl7.org/fhir/sid/icd-10",
  "ICD-9-CM": "http://hl7.org/fhir/sid/icd-9-cm",
  "CLINICAL-TERM": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
  LOINC: "http://loinc.org"
};
const MIN_RECORDED_DATE_MS = Date.UTC(2014, 5, 3, 0, 0, 0);
function mapTerminologySystemUri(system) {
  if (!system)
    return TERMINOLOGY_SYSTEM_URIS.SNOMED;
  return TERMINOLOGY_SYSTEM_URIS[system] || system;
}
function formatSatusehatUtcTimestamp(dateInput) {
  const raw = dateInput ? new Date(dateInput) : /* @__PURE__ */ new Date();
  const ms = Number.isNaN(raw.getTime()) ? Date.now() : raw.getTime();
  const clamped = new Date(Math.max(ms, MIN_RECORDED_DATE_MS));
  return clamped.toISOString().replace(/\.\d{3}Z$/, "+00:00");
}
function buildAllergyIntolerancePayload({
  allergy,
  patient,
  recorder = null,
  satusehatEncounterId = null,
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number) {
    throw new Error("Patient ihs_number is required for AllergyIntolerance");
  }
  if (!satusehatEncounterId) {
    throw new Error("SATUSEHAT Encounter ID is required for AllergyIntolerance");
  }
  if (!recorder?.ihs_practitioner_id) {
    throw new Error("Recorder ihs_practitioner_id is required for AllergyIntolerance");
  }
  if (!allergy?.category || !allergy?.substance_code || !allergy?.substance_display) {
    throw new Error("Allergy category, substance_code, and substance_display are required");
  }
  const payload = {
    resourceType: "AllergyIntolerance",
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/allergy/${orgId}`,
        use: "official",
        value: String(allergy.id)
      }
    ],
    clinicalStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical",
          code: "active",
          display: "Active"
        }
      ]
    },
    verificationStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification",
          code: "confirmed",
          display: "Confirmed"
        }
      ]
    },
    type: "allergy",
    category: [allergy.category],
    code: {
      coding: [
        {
          system: mapTerminologySystemUri(allergy.substance_system),
          code: String(allergy.substance_code),
          display: allergy.substance_display
        }
      ]
    },
    patient: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    encounter: {
      reference: `Encounter/${satusehatEncounterId}`
    },
    recordedDate: formatSatusehatUtcTimestamp(allergy.created_at),
    recorder: {
      reference: `Practitioner/${recorder.ihs_practitioner_id}`,
      display: recorder.name
    }
  };
  if (allergy.reaction) {
    payload.reaction = [
      {
        manifestation: [
          {
            coding: [
              {
                system: "http://snomed.info/sct",
                code: String(allergy.reaction),
                display: allergy.reaction_display || String(allergy.reaction)
              }
            ]
          }
        ]
      }
    ];
  }
  if (allergy.satusehat_id) {
    payload.id = String(allergy.satusehat_id);
  }
  return payload;
}
async function sendAllergyIntolerance({ allergy, patient, recorder = null, satusehatEncounterId = null }) {
  const token = await getToken();
  const baseUrl = getBaseUrl();
  const payload = buildAllergyIntolerancePayload({ allergy, patient, recorder, satusehatEncounterId });
  const isUpdate = Boolean(allergy.satusehat_id);
  const url = isUpdate ? `${baseUrl}/AllergyIntolerance/${allergy.satusehat_id}` : `${baseUrl}/AllergyIntolerance`;
  const res = await fetch(url, {
    method: isUpdate ? "PUT" : "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    if (res.status === 400 && payload.reaction && (text.includes("11149") || text.includes("manifestation"))) {
      const { reaction: _omitted, ...payloadWithoutReaction } = payload;
      const retryRes = await fetch(url, {
        method: isUpdate ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payloadWithoutReaction)
      });
      if (retryRes.ok) {
        return retryRes.json();
      }
      const retryText = await retryRes.text();
      throw new Error(`SatuSehat AllergyIntolerance failed: ${retryRes.status} - ${retryText}`);
    }
    throw new Error(`SatuSehat AllergyIntolerance failed: ${res.status} - ${text}`);
  }
  return res.json();
}
async function syncPatientAllergiesToSatusehat({
  patientId,
  onlyUnsent = false,
  allergyIds = null,
  lookupIhsIfMissing = true,
  satusehatEncounterId = null,
  fallbackDoctor = null
}) {
  if (!patientId)
    return [];
  const [patient] = await db.select({
    id: patients.id,
    nik: patients.nik,
    ihs_number: patients.ihs_number,
    ihs_lookup_status: patients.ihs_lookup_status,
    nama_lengkap: patients.nama_lengkap,
    birth_date: patients.birth_date,
    gender: patients.gender
  }).from(patients).where(eq(patients.id, patientId)).limit(1);
  if (!patient)
    return [];
  let resolvedIhsNumber = patient.ihs_number || null;
  if (!resolvedIhsNumber && !patient.ihs_lookup_status && lookupIhsIfMissing && /^\d{16}$/.test(String(patient.nik || "").trim())) {
    try {
      const lookup = await searchPatientIhsNumber(patient);
      resolvedIhsNumber = lookup.ihsNumber;
      await db.update(patients).set({ ihs_number: lookup.ihsNumber, ihs_lookup_status: lookup.status, ihs_checked_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() }).where(eq(patients.id, patientId));
    } catch (err) {
      console.error("SATUSEHAT IHS lookup failed");
      await db.update(patients).set({ ihs_lookup_status: "error", ihs_checked_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() }).where(eq(patients.id, patientId));
    }
  }
  if (!resolvedIhsNumber)
    return [];
  let resolvedEncounterId = satusehatEncounterId || null;
  if (!resolvedEncounterId) {
    const [latestSyncedEncounter] = await db.select({
      satusehat_encounter_id: encounters.satusehat_encounter_id
    }).from(encounters).where(and(
      eq(encounters.patient_id, patientId),
      isNotNull(encounters.satusehat_encounter_id)
    )).orderBy(desc(encounters.created_at)).limit(1);
    resolvedEncounterId = latestSyncedEncounter?.satusehat_encounter_id || null;
  }
  if (!resolvedEncounterId) {
    console.info(`Skipping SATUSEHAT AllergyIntolerance sync for patient ${patientId}: no satusehat_encounter_id available yet`);
    return [];
  }
  const conditions = [eq(patientAllergy.patient_id, patientId)];
  if (onlyUnsent) {
    conditions.push(isNull(patientAllergy.satusehat_id));
  }
  if (Array.isArray(allergyIds) && allergyIds.length > 0) {
    conditions.push(inArray(patientAllergy.id, allergyIds));
  }
  const recorderUsers = alias(users, "recorder_users");
  const rows = await db.select({
    id: patientAllergy.id,
    satusehat_id: patientAllergy.satusehat_id,
    category: patientAllergy.category,
    reaction: patientAllergy.reaction,
    reaction_display: patientAllergy.reaction_display,
    created_at: patientAllergy.created_at,
    substance_system: terminologyMaster.system,
    substance_code: terminologyMaster.code,
    substance_display: terminologyMaster.display,
    recorder_ihs_id: recorderUsers.ihs_practitioner_id,
    recorder_name: recorderUsers.name
  }).from(patientAllergy).leftJoin(terminologyMaster, eq(patientAllergy.substance_id, terminologyMaster.id)).leftJoin(recorderUsers, eq(patientAllergy.recorded_by, recorderUsers.id)).where(and(...conditions));
  const patientPayload = {
    ihs_number: resolvedIhsNumber,
    nama_lengkap: patient.nama_lengkap
  };
  const results = [];
  for (const allergyRow of rows) {
    if (!allergyRow.category || !allergyRow.substance_code || !allergyRow.substance_display) {
      continue;
    }
    const recorder = allergyRow.recorder_ihs_id ? { ihs_practitioner_id: allergyRow.recorder_ihs_id, name: allergyRow.recorder_name } : fallbackDoctor?.ihs_practitioner_id ? { ihs_practitioner_id: fallbackDoctor.ihs_practitioner_id, name: fallbackDoctor.name } : null;
    if (!recorder?.ihs_practitioner_id) {
      console.warn(`Skipping SATUSEHAT AllergyIntolerance sync (${allergyRow.id}): recorder has no ihs_practitioner_id`);
      continue;
    }
    try {
      const synced = await sendAllergyIntolerance({
        allergy: allergyRow,
        patient: patientPayload,
        recorder,
        satusehatEncounterId: resolvedEncounterId
      });
      if (synced?.id) {
        await db.update(patientAllergy).set({
          satusehat_id: synced.id,
          satusehat_sent_at: /* @__PURE__ */ new Date()
        }).where(eq(patientAllergy.id, allergyRow.id));
        results.push({ id: allergyRow.id, satusehat_id: synced.id });
      }
    } catch (err) {
      console.error(`SATUSEHAT AllergyIntolerance sync error (${allergyRow.id}):`, err);
    }
  }
  return results;
}
const ENCOUNTER_STATUS_MAP = {
  "Planned": "planned",
  "In Progress": "in-progress",
  "On Hold": "on-hold",
  "Discharged": "finished",
  "Completed": "finished",
  "Cancelled": "cancelled",
  "Discontinued": "cancelled"
};
const STATUS_HISTORY_MAP = {
  "Arrived": "arrived",
  "In Progress": "in-progress",
  "Finished": "finished"
};
function mapEncounterStatusToFhir(encounterStatus, statusHistoryRows = []) {
  if (encounterStatus === "Planned") {
    const hasArrived = statusHistoryRows.some((r) => r.status === "Arrived");
    return hasArrived ? "arrived" : "planned";
  }
  return ENCOUNTER_STATUS_MAP[encounterStatus] || "arrived";
}
const DIAGNOSIS_ROLE_MAP = new Map(DIAGNOSIS_ROLES.map((r) => [r.code, r]));
function resolveDiagnosisUse({ diagnosisRow, encounter, proceduresCount = 0, hasToothProcedure = false }) {
  let roleCode = diagnosisRow?.diagnosis_role;
  if (!roleCode || !DIAGNOSIS_ROLE_MAP.has(roleCode)) {
    const isSurgicalContext = encounter?.reason_type === "procedure" || proceduresCount > 0 || hasToothProcedure;
    if (diagnosisRow?.is_primary) {
      roleCode = isSurgicalContext ? hasToothProcedure ? "post-op" : "pre-op" : "AD";
    } else {
      roleCode = "CM";
    }
  }
  const role = DIAGNOSIS_ROLE_MAP.get(roleCode) || DIAGNOSIS_ROLE_MAP.get("AD");
  return {
    coding: [
      {
        system: role.system,
        code: role.code,
        display: role.display
      }
    ]
  };
}
function buildEncounterDiagnosisList({ diagnosisRows = [], encounter, proceduresCount = 0, toothIdsWithProcedures = /* @__PURE__ */ new Set() }) {
  const groups = /* @__PURE__ */ new Map();
  for (const row of diagnosisRows) {
    if (!row.satusehat_id || !row.icd10_id)
      continue;
    const existing = groups.get(row.icd10_id);
    const rowHasProc = toothIdsWithProcedures.has(row.tooth_id);
    if (!existing) {
      groups.set(row.icd10_id, {
        ...row,
        hasToothProcedure: rowHasProc
      });
    } else {
      if (row.is_primary)
        existing.is_primary = true;
      if (!existing.diagnosis_role && row.diagnosis_role)
        existing.diagnosis_role = row.diagnosis_role;
      if (rowHasProc)
        existing.hasToothProcedure = true;
      if (new Date(row.created_at) < new Date(existing.created_at)) {
        existing.created_at = row.created_at;
      }
    }
  }
  const grouped = Array.from(groups.values()).sort(
    (a, b) => new Date(a.created_at) - new Date(b.created_at)
  );
  if (grouped.length === 0)
    return [];
  const primaryIdx = grouped.findIndex((g) => g.is_primary);
  if (primaryIdx === -1) {
    console.warn(`Encounter ${encounter?.id}: no primary diagnosis marked; using earliest diagnosis as rank 1`);
  }
  const rankOneIdx = primaryIdx === -1 ? 0 : primaryIdx;
  const ordered = [
    grouped[rankOneIdx],
    ...grouped.filter((_, idx) => idx !== rankOneIdx)
  ];
  return ordered.map((group, idx) => ({
    condition: {
      reference: `Condition/${group.satusehat_id}`,
      display: group.icd10_display
    },
    use: resolveDiagnosisUse({
      diagnosisRow: group,
      encounter,
      proceduresCount,
      hasToothProcedure: group.hasToothProcedure
    }),
    rank: idx + 1
  }));
}
function buildEncounterPayload({
  encounter,
  patient,
  doctor = null,
  location,
  statusHistoryRows = [],
  reasonTerm = null,
  diagnosisEntries = [],
  referralRows = [],
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number) {
    throw new Error("Patient ihs_number is required for Encounter");
  }
  if (!location?.id) {
    throw new Error("Location ID is required for Encounter");
  }
  const sortedHistory = [...statusHistoryRows].sort(
    (a, b) => new Date(a.start_at) - new Date(b.start_at)
  );
  const arrivedRow = sortedHistory.find((r) => r.status === "Arrived") || sortedHistory[0];
  const finishedRow = sortedHistory.find((r) => r.status === "Finished");
  const periodStart = formatSatusehatUtcTimestamp(arrivedRow?.start_at || encounter.created_at);
  const isPut = Boolean(encounter.satusehat_encounter_id);
  const fhirStatus = mapEncounterStatusToFhir(encounter.status, sortedHistory);
  const fhirStatusHistory = sortedHistory.map((row) => {
    const mappedStatus = STATUS_HISTORY_MAP[row.status] || "arrived";
    const period = {
      start: formatSatusehatUtcTimestamp(row.start_at)
    };
    if (row.end_at) {
      period.end = formatSatusehatUtcTimestamp(row.end_at);
    } else if (mappedStatus === "finished") {
      period.end = formatSatusehatUtcTimestamp(row.start_at);
    }
    return { status: mappedStatus, period };
  });
  if (fhirStatusHistory.length === 0) {
    fhirStatusHistory.push({
      status: fhirStatus === "planned" ? "arrived" : fhirStatus,
      period: { start: periodStart }
    });
  }
  const actClass = {
    system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
    code: "AMB",
    display: "ambulatory"
  };
  const payload = {
    resourceType: "Encounter",
    ...isPut ? { id: String(encounter.satusehat_encounter_id) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/encounter/${orgId}`,
        use: "official",
        value: String(encounter.id)
      }
    ],
    status: fhirStatus,
    statusHistory: fhirStatusHistory,
    class: actClass,
    classHistory: [
      {
        class: actClass,
        period: { start: periodStart }
      }
    ],
    subject: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    period: {
      start: periodStart,
      ...isPut && finishedRow ? { end: formatSatusehatUtcTimestamp(finishedRow.end_at || finishedRow.start_at) } : {}
    },
    location: [
      {
        location: {
          reference: `Location/${location.id}`,
          display: location.name || "Poli Gigi"
        }
      }
    ],
    serviceProvider: {
      reference: `Organization/${orgId}`
    }
  };
  if (doctor?.ihs_practitioner_id) {
    payload.participant = [
      {
        type: [
          {
            coding: [
              {
                system: "http://terminology.hl7.org/CodeSystem/v3-ParticipationType",
                code: "ATND",
                display: "attender"
              }
            ]
          }
        ],
        individual: {
          reference: `Practitioner/${doctor.ihs_practitioner_id}`,
          display: doctor.name
        }
      }
    ];
  }
  if (reasonTerm?.code && reasonTerm?.display) {
    payload.reasonCode = [
      {
        coding: [
          {
            system: mapTerminologySystemUri(reasonTerm.system),
            code: String(reasonTerm.code),
            display: reasonTerm.display
          }
        ]
      }
    ];
  }
  if (isPut && diagnosisEntries.length > 0) {
    payload.diagnosis = diagnosisEntries;
  }
  const satusehatReferrals = referralRows.filter((r) => r.satusehat_id);
  if (satusehatReferrals.length > 0) {
    payload.basedOn = satusehatReferrals.map((r) => ({
      reference: `ServiceRequest/${r.satusehat_id}`
    }));
  }
  return payload;
}
async function syncEncounterToSatusehat(encounterId) {
  if (!encounterId)
    return null;
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat)
    return null;
  if ((encounter.status === "Cancelled" || encounter.status === "Discontinued") && !encounter.satusehat_encounter_id) {
    return null;
  }
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient)
    return null;
  let resolvedIhsNumber = patient.ihs_number || null;
  if (!resolvedIhsNumber && !patient.ihs_lookup_status && /^\d{16}$/.test(String(patient.nik || "").trim())) {
    const lookup = await searchPatientIhsNumber(patient);
    resolvedIhsNumber = lookup.ihsNumber;
    await db.update(patients).set({ ihs_number: lookup.ihsNumber, ihs_lookup_status: lookup.status, ihs_checked_at: /* @__PURE__ */ new Date(), updated_at: /* @__PURE__ */ new Date() }).where(eq(patients.id, patient.id));
  }
  if (!resolvedIhsNumber) {
    console.warn(`Skipping SATUSEHAT Encounter sync (${encounterId}): patient has no ihs_number`);
    return null;
  }
  let location = null;
  if (encounter.location_id) {
    const [loc] = await db.select().from(locations).where(eq(locations.id, encounter.location_id)).limit(1);
    location = loc || null;
  }
  if (!location) {
    const [firstLoc] = await db.select().from(locations).orderBy(asc(locations.created_at)).limit(1);
    location = firstLoc || (private_env.SATUSEHAT_LOCATION_ID ? { id: private_env.SATUSEHAT_LOCATION_ID, name: private_env.SATUSEHAT_LOCATION_NAME || "Poli Gigi" } : null);
  }
  if (!location?.id) {
    console.warn(`Skipping SATUSEHAT Encounter sync (${encounterId}): no Location configured`);
    return null;
  }
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  const statusHistoryRows = await db.select().from(statusHistory).where(eq(statusHistory.encounter_id, encounterId)).orderBy(asc(statusHistory.start_at));
  let reasonTerm = null;
  if (encounter.encounter_reason_id) {
    const [term] = await db.select().from(terminologyMaster).where(eq(terminologyMaster.id, encounter.encounter_reason_id)).limit(1);
    reasonTerm = term || null;
  }
  let diagnosisEntries = [];
  if (encounter.satusehat_encounter_id) {
    const allDiagRows = [];
    let totalProceduresCount = 0;
    const toothIdsWithProcedures = /* @__PURE__ */ new Set();
    const odontoList = await db.select({ id: encounterOdontograms.id }).from(encounterOdontograms).where(eq(encounterOdontograms.encounter_id, encounterId)).limit(1);
    if (odontoList.length > 0) {
      const teeth = await db.select({ id: odontogramTeeth.id }).from(odontogramTeeth).where(eq(odontogramTeeth.odontogram_id, odontoList[0].id));
      const toothIds = teeth.map((t) => t.id);
      if (toothIds.length > 0) {
        const odoDiagRows = await db.select({
          id: odontogramDiagnoses.id,
          satusehat_id: odontogramDiagnoses.satusehat_id,
          tooth_id: odontogramDiagnoses.tooth_id,
          icd10_id: odontogramDiagnoses.icd10_id,
          is_primary: odontogramDiagnoses.is_primary,
          diagnosis_role: odontogramDiagnoses.diagnosis_role,
          created_at: odontogramDiagnoses.created_at,
          icd10_display: terminologyMaster.display
        }).from(odontogramDiagnoses).leftJoin(terminologyMaster, eq(odontogramDiagnoses.icd10_id, terminologyMaster.id)).where(inArray(odontogramDiagnoses.tooth_id, toothIds));
        const odoProcRows = await db.select({ tooth_id: odontogramProcedures.tooth_id }).from(odontogramProcedures).where(inArray(odontogramProcedures.tooth_id, toothIds));
        allDiagRows.push(...odoDiagRows);
        totalProceduresCount += odoProcRows.length;
        for (const p of odoProcRows)
          toothIdsWithProcedures.add(p.tooth_id);
      }
    }
    const soapDiagRows = await db.select({
      id: encounterDiagnoses.id,
      satusehat_id: encounterDiagnoses.satusehat_id,
      icd10_id: encounterDiagnoses.icd10_id,
      is_primary: encounterDiagnoses.is_primary,
      diagnosis_role: encounterDiagnoses.diagnosis_role,
      created_at: encounterDiagnoses.created_at,
      icd10_display: terminologyMaster.display
    }).from(encounterDiagnoses).leftJoin(terminologyMaster, eq(encounterDiagnoses.icd10_id, terminologyMaster.id)).where(eq(encounterDiagnoses.encounter_id, encounterId));
    for (const sd of soapDiagRows) {
      allDiagRows.push({ ...sd, tooth_id: null });
    }
    const soapProcRows = await db.select({ id: encounterProcedures.id }).from(encounterProcedures).where(eq(encounterProcedures.encounter_id, encounterId));
    totalProceduresCount += soapProcRows.length;
    if (allDiagRows.length > 0) {
      diagnosisEntries = buildEncounterDiagnosisList({
        diagnosisRows: allDiagRows,
        encounter,
        proceduresCount: totalProceduresCount,
        toothIdsWithProcedures
      });
    }
  }
  let referralRows = [];
  if (encounter.encounter_referral_id) {
    referralRows = await db.select().from(encounterReferrals).where(eq(encounterReferrals.id, encounter.encounter_referral_id)).limit(1);
  }
  const payload = buildEncounterPayload({
    encounter,
    patient: { ...patient, ihs_number: resolvedIhsNumber },
    doctor,
    location,
    statusHistoryRows,
    reasonTerm,
    diagnosisEntries,
    referralRows
  });
  const token = await getToken();
  const baseUrl = getBaseUrl();
  const isPut = Boolean(encounter.satusehat_encounter_id);
  const url = isPut ? `${baseUrl}/Encounter/${encounter.satusehat_encounter_id}` : `${baseUrl}/Encounter`;
  const res = await fetch(url, {
    method: isPut ? "PUT" : "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`SatuSehat Encounter ${isPut ? "PUT" : "POST"} failed: ${res.status} - ${text}`);
  }
  const result = await res.json();
  const satusehatEncounterId = result?.id || encounter.satusehat_encounter_id;
  if (satusehatEncounterId) {
    await db.update(encounters).set({
      satusehat_encounter_id: satusehatEncounterId,
      satusehat_status: payload.status,
      satusehat_sent_at: /* @__PURE__ */ new Date(),
      updated_at: /* @__PURE__ */ new Date()
    }).where(eq(encounters.id, encounterId));
  }
  return result;
}
const CONDITION_CATEGORY_META = {
  "encounter-diagnosis": "Encounter Diagnosis",
  "problem-list-item": "Problem List Item"
};
function buildConditionPayload({
  satusehatId = null,
  identifierValue,
  categoryCode = "encounter-diagnosis",
  codeSystem,
  code,
  display,
  patient,
  satusehatEncounterId,
  recordedDate,
  recorder = null,
  noteText = null,
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number) {
    throw new Error("Patient ihs_number is required for Condition");
  }
  if (!satusehatEncounterId) {
    throw new Error("SATUSEHAT Encounter ID is required for Condition");
  }
  if (!code || !display) {
    throw new Error("Condition code and display are required");
  }
  const categoryDisplay = CONDITION_CATEGORY_META[categoryCode] || categoryCode;
  const payload = {
    resourceType: "Condition",
    ...satusehatId ? { id: String(satusehatId) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/condition/${orgId}`,
        use: "official",
        value: String(identifierValue)
      }
    ],
    clinicalStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/condition-clinical",
          code: "active",
          display: "Active"
        }
      ]
    },
    category: [
      {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/condition-category",
            code: categoryCode,
            display: categoryDisplay
          }
        ]
      }
    ],
    code: {
      coding: [
        {
          system: mapTerminologySystemUri(codeSystem),
          code: String(code),
          display
        }
      ]
    },
    subject: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    encounter: {
      reference: `Encounter/${satusehatEncounterId}`
    },
    recordedDate: formatSatusehatUtcTimestamp(recordedDate)
  };
  if (recorder?.ihs_practitioner_id) {
    payload.recorder = {
      reference: `Practitioner/${recorder.ihs_practitioner_id}`,
      display: recorder.name
    };
  }
  if (noteText && String(noteText).trim().length > 0) {
    payload.note = [{ text: String(noteText).trim() }];
  }
  return payload;
}
async function sendConditionResource(payload) {
  const token = await getToken();
  const baseUrl = getBaseUrl();
  const isUpdate = Boolean(payload?.id);
  const url = isUpdate ? `${baseUrl}/Condition/${payload.id}` : `${baseUrl}/Condition`;
  const res = await fetch(url, {
    method: isUpdate ? "PUT" : "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`SatuSehat Condition ${isUpdate ? "PUT" : "POST"} failed: ${res.status} - ${text}`);
  }
  return res.json();
}
async function syncEncounterChiefComplaintCondition(encounterId) {
  if (!encounterId)
    return null;
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id || !encounter.encounter_reason_id) {
    return null;
  }
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return null;
  const [reasonTerm] = await db.select().from(terminologyMaster).where(eq(terminologyMaster.id, encounter.encounter_reason_id)).limit(1);
  if (!reasonTerm?.code || !reasonTerm?.display)
    return null;
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  const payload = buildConditionPayload({
    satusehatId: encounter.satusehat_chief_complaint_id,
    identifierValue: `${encounter.id}-CC`,
    categoryCode: "problem-list-item",
    codeSystem: reasonTerm.system,
    code: reasonTerm.code,
    display: reasonTerm.display,
    patient,
    satusehatEncounterId: encounter.satusehat_encounter_id,
    recordedDate: encounter.created_at,
    recorder: doctor,
    noteText: encounter.subjective
  });
  const result = await sendConditionResource(payload);
  if (result?.id && result.id !== encounter.satusehat_chief_complaint_id) {
    await db.update(encounters).set({ satusehat_chief_complaint_id: result.id, updated_at: /* @__PURE__ */ new Date() }).where(eq(encounters.id, encounterId));
  }
  return result;
}
async function syncPatientDiseaseHistoryConditions({
  patientId,
  satusehatEncounterId,
  encounterId = null,
  fallbackDoctor = null
}) {
  if (!patientId || !satusehatEncounterId)
    return [];
  const [patient] = await db.select().from(patients).where(eq(patients.id, patientId)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const rows = await db.select({
    id: patientDiseaseHistory.id,
    satusehat_id: patientDiseaseHistory.satusehat_id,
    encounter_id: patientDiseaseHistory.encounter_id,
    type: patientDiseaseHistory.type,
    description: patientDiseaseHistory.description,
    created_at: patientDiseaseHistory.created_at,
    codeSystem: terminologyMaster.system,
    code: terminologyMaster.code,
    display: terminologyMaster.display
  }).from(patientDiseaseHistory).leftJoin(terminologyMaster, eq(patientDiseaseHistory.terminology_id, terminologyMaster.id)).where(and(
    eq(patientDiseaseHistory.patient_id, patientId),
    eq(patientDiseaseHistory.type, "personal"),
    isNull(patientDiseaseHistory.satusehat_id)
  ));
  const results = [];
  for (const row of rows) {
    if (!row.code || !row.display)
      continue;
    try {
      const payload = buildConditionPayload({
        identifierValue: row.id,
        categoryCode: "problem-list-item",
        codeSystem: row.codeSystem,
        code: row.code,
        display: row.display,
        patient,
        satusehatEncounterId,
        recordedDate: row.created_at,
        recorder: fallbackDoctor,
        noteText: row.description
      });
      const created = await sendConditionResource(payload);
      if (created?.id) {
        await db.update(patientDiseaseHistory).set({
          satusehat_id: created.id,
          satusehat_sent_at: /* @__PURE__ */ new Date(),
          ...row.encounter_id ? {} : encounterId ? { encounter_id: encounterId } : {}
        }).where(eq(patientDiseaseHistory.id, row.id));
        results.push({ id: row.id, satusehat_id: created.id });
      }
    } catch (err) {
      console.error(`SATUSEHAT Disease History Condition error (${row.id}):`, err);
    }
  }
  return results;
}
async function syncEncounterDiagnosisConditions(encounterId) {
  if (!encounterId)
    return [];
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id) {
    return [];
  }
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  const results = [];
  const odontoList = await db.select({ id: encounterOdontograms.id }).from(encounterOdontograms).where(eq(encounterOdontograms.encounter_id, encounterId)).limit(1);
  if (odontoList.length > 0) {
    const teeth = await db.select({
      id: odontogramTeeth.id,
      tooth_number: odontogramTeeth.tooth_number
    }).from(odontogramTeeth).where(eq(odontogramTeeth.odontogram_id, odontoList[0].id));
    if (teeth.length > 0) {
      const toothIds = teeth.map((t) => t.id);
      const toothNumberById = new Map(teeth.map((t) => [t.id, t.tooth_number]));
      const diagRows = await db.select({
        id: odontogramDiagnoses.id,
        satusehat_id: odontogramDiagnoses.satusehat_id,
        tooth_id: odontogramDiagnoses.tooth_id,
        icd10_id: odontogramDiagnoses.icd10_id,
        created_at: odontogramDiagnoses.created_at,
        codeSystem: terminologyMaster.system,
        code: terminologyMaster.code,
        display: terminologyMaster.display
      }).from(odontogramDiagnoses).leftJoin(terminologyMaster, eq(odontogramDiagnoses.icd10_id, terminologyMaster.id)).where(inArray(odontogramDiagnoses.tooth_id, toothIds)).orderBy(asc(odontogramDiagnoses.created_at));
      const groups = /* @__PURE__ */ new Map();
      for (const row of diagRows) {
        if (!row.icd10_id || !row.code || !row.display)
          continue;
        const toothNum = toothNumberById.get(row.tooth_id);
        const existing = groups.get(row.icd10_id);
        if (!existing) {
          groups.set(row.icd10_id, {
            icd10_id: row.icd10_id,
            representativeId: row.id,
            satusehat_id: row.satusehat_id || null,
            created_at: row.created_at,
            codeSystem: row.codeSystem || "ICD-10",
            code: row.code,
            display: row.display,
            rowIds: [row.id],
            toothNumbers: toothNum ? [toothNum] : []
          });
        } else {
          existing.rowIds.push(row.id);
          if (!existing.satusehat_id && row.satusehat_id)
            existing.satusehat_id = row.satusehat_id;
          if (toothNum && !existing.toothNumbers.includes(toothNum))
            existing.toothNumbers.push(toothNum);
        }
      }
      for (const group of groups.values()) {
        const noteText = group.toothNumbers.length > 0 ? `${group.toothNumbers.length === 1 ? "Tooth" : "Teeth"} ${group.toothNumbers.join(", ")}` : null;
        try {
          const payload = buildConditionPayload({
            satusehatId: group.satusehat_id,
            identifierValue: group.representativeId,
            categoryCode: "encounter-diagnosis",
            codeSystem: group.codeSystem,
            code: group.code,
            display: group.display,
            patient,
            satusehatEncounterId: encounter.satusehat_encounter_id,
            recordedDate: group.created_at,
            recorder: doctor,
            noteText
          });
          const synced = await sendConditionResource(payload);
          const conditionId = synced?.id || group.satusehat_id;
          if (conditionId) {
            await db.update(odontogramDiagnoses).set({
              satusehat_id: conditionId,
              satusehat_sent_at: /* @__PURE__ */ new Date()
            }).where(inArray(odontogramDiagnoses.id, group.rowIds));
            results.push({ icd10_id: group.icd10_id, satusehat_id: conditionId });
          }
        } catch (err) {
          console.error(`SATUSEHAT Diagnosis Condition sync error (${group.code}):`, err);
        }
      }
    }
  }
  const soapDiagRows = await db.select({
    id: encounterDiagnoses.id,
    satusehat_id: encounterDiagnoses.satusehat_id,
    icd10_id: encounterDiagnoses.icd10_id,
    created_at: encounterDiagnoses.created_at,
    codeSystem: terminologyMaster.system,
    code: terminologyMaster.code,
    display: terminologyMaster.display
  }).from(encounterDiagnoses).leftJoin(terminologyMaster, eq(encounterDiagnoses.icd10_id, terminologyMaster.id)).where(eq(encounterDiagnoses.encounter_id, encounterId)).orderBy(asc(encounterDiagnoses.created_at));
  for (const row of soapDiagRows) {
    if (!row.icd10_id || !row.code || !row.display)
      continue;
    try {
      const payload = buildConditionPayload({
        satusehatId: row.satusehat_id,
        identifierValue: row.id,
        categoryCode: "encounter-diagnosis",
        codeSystem: row.codeSystem || "ICD-10",
        code: row.code,
        display: row.display,
        patient,
        satusehatEncounterId: encounter.satusehat_encounter_id,
        recordedDate: row.created_at,
        recorder: doctor,
        noteText: null
      });
      const synced = await sendConditionResource(payload);
      const conditionId = synced?.id || row.satusehat_id;
      if (conditionId) {
        await db.update(encounterDiagnoses).set({
          satusehat_id: conditionId,
          satusehat_sent_at: /* @__PURE__ */ new Date()
        }).where(eq(encounterDiagnoses.id, row.id));
        results.push({ icd10_id: row.icd10_id, satusehat_id: conditionId });
      }
    } catch (err) {
      console.error(`SATUSEHAT SOAP Diagnosis Condition sync error (${row.code}):`, err);
    }
  }
  return results;
}
async function sendFhirResource(resourceType, payload) {
  const token = await getToken();
  const baseUrl = getBaseUrl();
  const isUpdate = Boolean(payload?.id);
  const url = isUpdate ? `${baseUrl}/${resourceType}/${payload.id}` : `${baseUrl}/${resourceType}`;
  const res = await fetch(url, {
    method: isUpdate ? "PUT" : "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`SatuSehat ${resourceType} ${isUpdate ? "PUT" : "POST"} failed: ${res.status} - ${text}`);
  }
  return res.json();
}
function buildMedicationPayload({
  satusehatMedicationId = null,
  terminologyId,
  kfaCode,
  kfaDisplay,
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!terminologyId || !kfaCode || !kfaDisplay) {
    throw new Error("KFA terminologyId, code, and display are required for Medication");
  }
  return {
    resourceType: "Medication",
    ...satusehatMedicationId ? { id: String(satusehatMedicationId) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/medication/${orgId}`,
        use: "official",
        value: String(terminologyId)
      }
    ],
    code: {
      coding: [
        {
          system: "http://sys-ids.kemkes.go.id/kfa",
          code: String(kfaCode),
          display: kfaDisplay
        }
      ]
    },
    status: "active",
    extension: [
      {
        url: "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
        valueCodeableConcept: {
          coding: [
            {
              system: "http://terminology.kemkes.go.id/CodeSystem/medication-type",
              code: "NC",
              display: "Non-compound"
            }
          ]
        }
      }
    ]
  };
}
function buildMedicationRequestPayload({
  prescription,
  encounter,
  patient,
  doctor = null,
  satusehatMedicationId,
  kfaDisplay,
  primaryDiagnosis = null,
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number || !encounter?.satusehat_encounter_id || !satusehatMedicationId) {
    throw new Error("Patient ihs_number, satusehat_encounter_id, and satusehatMedicationId are required for MedicationRequest");
  }
  const isFinished = encounter.status === "Completed" || encounter.status === "Discharged";
  const instructionText = prescription.instruction || prescription.dosage || null;
  const payload = {
    resourceType: "MedicationRequest",
    ...prescription.satusehat_id ? { id: String(prescription.satusehat_id) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/prescription/${orgId}`,
        use: "official",
        value: String(encounter.id)
      },
      {
        system: `http://sys-ids.kemkes.go.id/prescription-item/${orgId}`,
        use: "official",
        value: String(prescription.id)
      }
    ],
    status: isFinished ? "completed" : "active",
    intent: "order",
    category: [
      {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
            code: "outpatient",
            display: "Outpatient"
          }
        ]
      }
    ],
    priority: "routine",
    reportedBoolean: false,
    medicationReference: {
      reference: `Medication/${satusehatMedicationId}`,
      display: kfaDisplay
    },
    subject: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    encounter: {
      reference: `Encounter/${encounter.satusehat_encounter_id}`
    },
    authoredOn: formatSatusehatUtcTimestamp(prescription.created_at),
    substitution: {
      allowedBoolean: false
    }
  };
  if (doctor?.ihs_practitioner_id) {
    payload.requester = {
      reference: `Practitioner/${doctor.ihs_practitioner_id}`,
      display: doctor.name
    };
  }
  if (primaryDiagnosis?.code && primaryDiagnosis?.display) {
    payload.reasonCode = [
      {
        coding: [
          {
            system: "http://hl7.org/fhir/sid/icd-10",
            code: String(primaryDiagnosis.code),
            display: primaryDiagnosis.display
          }
        ]
      }
    ];
  }
  if (instructionText && String(instructionText).trim().length > 0) {
    payload.dosageInstruction = [
      {
        sequence: 1,
        text: String(instructionText).trim()
      }
    ];
  }
  if (prescription.quantity && prescription.quantity_unit) {
    const unitCode = mapUomToOrderableDrugForm(prescription.quantity_unit, prescription.dosage_form);
    if (unitCode) {
      const formMeta = ORDERABLE_DRUG_FORM_MAP[unitCode];
      payload.dispenseRequest = {
        quantity: {
          value: Number(prescription.quantity),
          unit: formMeta?.display || unitCode,
          system: ORDERABLE_DRUG_FORM_SYSTEM,
          code: unitCode
        }
      };
    }
  }
  return payload;
}
function buildMedicationStatementPayload({
  medication,
  patient,
  satusehatMedicationId,
  kfaDisplay,
  satusehatEncounterId = null,
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number || !satusehatMedicationId) {
    throw new Error("Patient ihs_number and satusehatMedicationId are required for MedicationStatement");
  }
  const payload = {
    resourceType: "MedicationStatement",
    ...medication.satusehat_id ? { id: String(medication.satusehat_id) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/medicationstatement/${orgId}`,
        use: "official",
        value: String(medication.id)
      }
    ],
    status: medication.clinical_status || "active",
    medicationReference: {
      reference: `Medication/${satusehatMedicationId}`,
      display: kfaDisplay
    },
    subject: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    dateAsserted: formatSatusehatUtcTimestamp(medication.created_at)
  };
  if (satusehatEncounterId) {
    payload.context = {
      reference: `Encounter/${satusehatEncounterId}`
    };
  }
  if (medication.note && String(medication.note).trim().length > 0) {
    payload.note = [{ text: String(medication.note).trim() }];
  }
  if (medication.dosage && String(medication.dosage).trim().length > 0) {
    payload.dosage = [{ text: String(medication.dosage).trim() }];
  }
  return payload;
}
async function getPrimaryDiagnosisForEncounter(encounterId) {
  const odontoList = await db.select({ id: encounterOdontograms.id }).from(encounterOdontograms).where(eq(encounterOdontograms.encounter_id, encounterId)).limit(1);
  if (odontoList.length > 0) {
    const teeth = await db.select({ id: odontogramTeeth.id }).from(odontogramTeeth).where(eq(odontogramTeeth.odontogram_id, odontoList[0].id));
    const toothIds = teeth.map((t) => t.id);
    if (toothIds.length > 0) {
      const diagRows = await db.select({
        is_primary: odontogramDiagnoses.is_primary,
        created_at: odontogramDiagnoses.created_at,
        code: terminologyMaster.code,
        display: terminologyMaster.display
      }).from(odontogramDiagnoses).leftJoin(terminologyMaster, eq(odontogramDiagnoses.icd10_id, terminologyMaster.id)).where(inArray(odontogramDiagnoses.tooth_id, toothIds)).orderBy(desc(odontogramDiagnoses.is_primary), asc(odontogramDiagnoses.created_at)).limit(1);
      if (diagRows.length > 0 && diagRows[0].code && diagRows[0].display) {
        return diagRows[0];
      }
    }
  }
  const soapDiagRows = await db.select({
    is_primary: encounterDiagnoses.is_primary,
    created_at: encounterDiagnoses.created_at,
    code: terminologyMaster.code,
    display: terminologyMaster.display
  }).from(encounterDiagnoses).leftJoin(terminologyMaster, eq(encounterDiagnoses.icd10_id, terminologyMaster.id)).where(eq(encounterDiagnoses.encounter_id, encounterId)).orderBy(desc(encounterDiagnoses.is_primary), asc(encounterDiagnoses.created_at)).limit(1);
  if (soapDiagRows.length > 0 && soapDiagRows[0].code && soapDiagRows[0].display) {
    return soapDiagRows[0];
  }
  return null;
}
async function syncEncounterPrescriptionsToSatusehat(encounterId) {
  if (!encounterId)
    return [];
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id) {
    return [];
  }
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  const primaryDiagnosis = await getPrimaryDiagnosisForEncounter(encounterId);
  const rows = await db.select({
    id: encounterPrescriptions.id,
    terminology_id: encounterPrescriptions.terminology_id,
    dosage: encounterPrescriptions.dosage,
    quantity: encounterPrescriptions.quantity,
    quantity_unit: encounterPrescriptions.quantity_unit,
    instruction: encounterPrescriptions.instruction,
    satusehat_medication_id: encounterPrescriptions.satusehat_medication_id,
    satusehat_id: encounterPrescriptions.satusehat_id,
    created_at: encounterPrescriptions.created_at,
    kfa_system: terminologyMaster.system,
    kfa_code: terminologyMaster.code,
    kfa_display: terminologyMaster.display
  }).from(encounterPrescriptions).leftJoin(terminologyMaster, eq(encounterPrescriptions.terminology_id, terminologyMaster.id)).where(eq(encounterPrescriptions.encounter_id, encounterId));
  const results = [];
  for (const rx of rows) {
    if (rx.kfa_system !== "KFA" || !rx.kfa_code || !rx.kfa_display) {
      console.warn(`Skipping SATUSEHAT Prescription sync (${rx.id}): missing KFA terminology`);
      continue;
    }
    try {
      const medPayload = buildMedicationPayload({
        satusehatMedicationId: rx.satusehat_medication_id,
        terminologyId: rx.terminology_id,
        kfaCode: rx.kfa_code,
        kfaDisplay: rx.kfa_display
      });
      const medRes = await sendFhirResource("Medication", medPayload);
      const satusehatMedicationId = medRes?.id || rx.satusehat_medication_id;
      if (!satusehatMedicationId)
        continue;
      const reqPayload = buildMedicationRequestPayload({
        prescription: rx,
        encounter,
        patient,
        doctor,
        satusehatMedicationId,
        kfaDisplay: rx.kfa_display,
        primaryDiagnosis
      });
      const reqRes = await sendFhirResource("MedicationRequest", reqPayload);
      const satusehatRequestId = reqRes?.id || rx.satusehat_id;
      await db.update(encounterPrescriptions).set({
        satusehat_medication_id: satusehatMedicationId,
        satusehat_id: satusehatRequestId || null,
        satusehat_sent_at: /* @__PURE__ */ new Date()
      }).where(eq(encounterPrescriptions.id, rx.id));
      results.push({
        id: rx.id,
        satusehat_medication_id: satusehatMedicationId,
        satusehat_id: satusehatRequestId
      });
    } catch (err) {
      console.error(`SATUSEHAT MedicationRequest sync error (${rx.id}):`, err);
    }
  }
  return results;
}
async function syncPatientMedicationsToSatusehat({
  patientId,
  satusehatEncounterId = null,
  encounterId = null,
  onlyUnsent = false,
  medicationIds = null
}) {
  if (!patientId)
    return [];
  const [patient] = await db.select().from(patients).where(eq(patients.id, patientId)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const conditions = [eq(patientMedication.patient_id, patientId)];
  if (onlyUnsent) {
    conditions.push(isNull(patientMedication.satusehat_id));
  }
  if (Array.isArray(medicationIds) && medicationIds.length > 0) {
    conditions.push(inArray(patientMedication.id, medicationIds));
  }
  const rows = await db.select({
    id: patientMedication.id,
    encounter_id: patientMedication.encounter_id,
    terminology_id: patientMedication.terminology_id,
    dosage: patientMedication.dosage,
    note: patientMedication.note,
    clinical_status: patientMedication.clinical_status,
    satusehat_medication_id: patientMedication.satusehat_medication_id,
    satusehat_id: patientMedication.satusehat_id,
    created_at: patientMedication.created_at,
    kfa_system: terminologyMaster.system,
    kfa_code: terminologyMaster.code,
    kfa_display: terminologyMaster.display,
    linked_ss_encounter_id: encounters.satusehat_encounter_id
  }).from(patientMedication).leftJoin(terminologyMaster, eq(patientMedication.terminology_id, terminologyMaster.id)).leftJoin(encounters, eq(patientMedication.encounter_id, encounters.id)).where(and(...conditions));
  const results = [];
  for (const med of rows) {
    if (med.kfa_system !== "KFA" || !med.kfa_code || !med.kfa_display) {
      console.warn(`Skipping SATUSEHAT MedicationStatement sync (${med.id}): missing KFA terminology`);
      continue;
    }
    const resolvedEncounterId = med.linked_ss_encounter_id || satusehatEncounterId || null;
    try {
      const medPayload = buildMedicationPayload({
        satusehatMedicationId: med.satusehat_medication_id,
        terminologyId: med.terminology_id,
        kfaCode: med.kfa_code,
        kfaDisplay: med.kfa_display
      });
      const medRes = await sendFhirResource("Medication", medPayload);
      const satusehatMedicationId = medRes?.id || med.satusehat_medication_id;
      if (!satusehatMedicationId)
        continue;
      const stmtPayload = buildMedicationStatementPayload({
        medication: med,
        patient,
        satusehatMedicationId,
        kfaDisplay: med.kfa_display,
        satusehatEncounterId: resolvedEncounterId
      });
      const stmtRes = await sendFhirResource("MedicationStatement", stmtPayload);
      const satusehatStmtId = stmtRes?.id || med.satusehat_id;
      await db.update(patientMedication).set({
        satusehat_medication_id: satusehatMedicationId,
        satusehat_id: satusehatStmtId || null,
        satusehat_sent_at: /* @__PURE__ */ new Date(),
        ...med.encounter_id ? {} : encounterId ? { encounter_id: encounterId } : {}
      }).where(eq(patientMedication.id, med.id));
      results.push({
        id: med.id,
        satusehat_medication_id: satusehatMedicationId,
        satusehat_id: satusehatStmtId
      });
    } catch (err) {
      console.error(`SATUSEHAT MedicationStatement sync error (${med.id}):`, err);
    }
  }
  return results;
}
const LOINC_SYSTEM = "http://loinc.org";
const SNOMED_SYSTEM = "http://snomed.info/sct";
const CLINICAL_TERM_SYSTEM = "http://terminology.kemkes.go.id/CodeSystem/clinical-term";
const BLOOD_TYPE_MAP = {
  A: { code: "LA19710-5", display: "Group A" },
  B: { code: "LA19709-7", display: "Group B" },
  AB: { code: "LA28449-9", display: "Group AB" },
  O: { code: "LA19708-9", display: "Group O" }
};
const RHESUS_MAP = {
  "+": { code: "LA6576-8", display: "Positive" },
  "-": { code: "LA6577-6", display: "Negative" }
};
const FILLED_MATERIALS = /* @__PURE__ */ new Set(["amf", "gif", "gif_fill", "cof", "cef", "tcf", "uif"]);
function buildObservationPayload({
  satusehatId = null,
  identifierValue,
  categoryCode = "exam",
  categoryDisplay = "Exam",
  codeSystem,
  code,
  display,
  patient,
  satusehatEncounterId,
  effectiveDateTime,
  performer,
  valueCodeableConcept = null,
  valueBoolean = void 0,
  valueInteger = void 0,
  valueQuantity = null,
  bodySite = null,
  component = null,
  interpretation = null,
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number || !satusehatEncounterId || !performer?.ihs_practitioner_id) {
    throw new Error("Patient ihs_number, satusehatEncounterId, and performer ihs_practitioner_id are required for Observation");
  }
  const payload = {
    resourceType: "Observation",
    ...satusehatId ? { id: String(satusehatId) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/observation/${orgId}`,
        use: "official",
        value: String(identifierValue)
      }
    ],
    status: "final",
    category: [
      {
        coding: [
          {
            system: "http://terminology.hl7.org/CodeSystem/observation-category",
            code: categoryCode,
            display: categoryDisplay
          }
        ]
      }
    ],
    code: {
      coding: [
        {
          system: codeSystem,
          code: String(code),
          display
        }
      ]
    },
    subject: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    encounter: {
      reference: `Encounter/${satusehatEncounterId}`
    },
    effectiveDateTime: formatSatusehatUtcTimestamp(effectiveDateTime),
    issued: formatSatusehatUtcTimestamp(effectiveDateTime),
    performer: [
      {
        reference: `Practitioner/${performer.ihs_practitioner_id}`,
        display: performer.name
      }
    ]
  };
  if (valueCodeableConcept)
    payload.valueCodeableConcept = valueCodeableConcept;
  if (typeof valueBoolean === "boolean")
    payload.valueBoolean = valueBoolean;
  if (typeof valueInteger === "number")
    payload.valueInteger = valueInteger;
  if (valueQuantity)
    payload.valueQuantity = valueQuantity;
  if (bodySite)
    payload.bodySite = bodySite;
  if (Array.isArray(component) && component.length > 0)
    payload.component = component;
  if (Array.isArray(interpretation) && interpretation.length > 0)
    payload.interpretation = interpretation;
  return payload;
}
async function upsertAndSendObservation({ encounterId, sourceType, sourceKey = "", buildPayloadFn }) {
  const [existing] = await db.select().from(satusehatObservations).where(and(
    eq(satusehatObservations.encounter_id, encounterId),
    eq(satusehatObservations.source_type, sourceType),
    eq(satusehatObservations.source_key, sourceKey)
  )).limit(1);
  const payload = buildPayloadFn(existing?.satusehat_id || null);
  const res = await sendFhirResource("Observation", payload);
  const satusehatId = res?.id || existing?.satusehat_id;
  if (satusehatId) {
    if (existing) {
      await db.update(satusehatObservations).set({ satusehat_id: satusehatId, satusehat_sent_at: /* @__PURE__ */ new Date() }).where(eq(satusehatObservations.id, existing.id));
    } else {
      await db.insert(satusehatObservations).values({
        encounter_id: encounterId,
        source_type: sourceType,
        source_key: sourceKey,
        satusehat_id: satusehatId,
        satusehat_sent_at: /* @__PURE__ */ new Date()
      });
    }
  }
  return satusehatId;
}
async function syncEncounterAnamnesisObservations(encounterId) {
  if (!encounterId)
    return [];
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id)
    return [];
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  if (!doctor?.ihs_practitioner_id)
    return [];
  const results = [];
  const bt = BLOOD_TYPE_MAP[patient.blood_type];
  if (bt) {
    try {
      const id = await upsertAndSendObservation({
        encounterId,
        sourceType: "blood_type",
        buildPayloadFn: (satusehatId) => buildObservationPayload({
          satusehatId,
          identifierValue: `${encounterId}-BLOODTYPE`,
          categoryCode: "survey",
          categoryDisplay: "Survey",
          codeSystem: LOINC_SYSTEM,
          code: "883-9",
          display: "ABO group [Type] in Blood",
          patient,
          satusehatEncounterId: encounter.satusehat_encounter_id,
          effectiveDateTime: encounter.created_at,
          performer: doctor,
          valueCodeableConcept: {
            coding: [{ system: LOINC_SYSTEM, code: bt.code, display: bt.display }]
          }
        })
      });
      if (id)
        results.push({ source_type: "blood_type", satusehat_id: id });
    } catch (err) {
      console.error(`SATUSEHAT BloodType Observation error (${encounterId}):`, err);
    }
  }
  const rh = RHESUS_MAP[patient.rhesus];
  if (rh) {
    try {
      const id = await upsertAndSendObservation({
        encounterId,
        sourceType: "rhesus",
        buildPayloadFn: (satusehatId) => buildObservationPayload({
          satusehatId,
          identifierValue: `${encounterId}-RHESUS`,
          categoryCode: "survey",
          categoryDisplay: "Survey",
          codeSystem: LOINC_SYSTEM,
          code: "10331-7",
          display: "Rh [Type] in Blood",
          patient,
          satusehatEncounterId: encounter.satusehat_encounter_id,
          effectiveDateTime: encounter.created_at,
          performer: doctor,
          valueCodeableConcept: {
            coding: [{ system: LOINC_SYSTEM, code: rh.code, display: rh.display }]
          }
        })
      });
      if (id)
        results.push({ source_type: "rhesus", satusehat_id: id });
    } catch (err) {
      console.error(`SATUSEHAT Rhesus Observation error (${encounterId}):`, err);
    }
  }
  const pregVal = encounter.pregnancy_status !== null && encounter.pregnancy_status !== void 0 ? encounter.pregnancy_status : patient.pregnancy_status === true ? true : null;
  if (patient.gender === "female" && pregVal !== null) {
    try {
      const pregCoding = pregVal ? { system: SNOMED_SYSTEM, code: "77386006", display: "Pregnant" } : { system: SNOMED_SYSTEM, code: "60001007", display: "Not pregnant" };
      const id = await upsertAndSendObservation({
        encounterId,
        sourceType: "pregnancy",
        buildPayloadFn: (satusehatId) => buildObservationPayload({
          satusehatId,
          identifierValue: `${encounterId}-PREGNANCY`,
          categoryCode: "survey",
          categoryDisplay: "Survey",
          codeSystem: LOINC_SYSTEM,
          code: "82810-3",
          display: "Pregnancy status",
          patient,
          satusehatEncounterId: encounter.satusehat_encounter_id,
          effectiveDateTime: encounter.created_at,
          performer: doctor,
          valueCodeableConcept: { coding: [pregCoding] }
        })
      });
      if (id)
        results.push({ source_type: "pregnancy", satusehat_id: id });
    } catch (err) {
      console.error(`SATUSEHAT Pregnancy Observation error (${encounterId}):`, err);
    }
  }
  return results;
}
async function syncEncounterOdontogramObservations(encounterId) {
  if (!encounterId)
    return [];
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id)
    return [];
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  if (!doctor?.ihs_practitioner_id)
    return [];
  const [odonto] = await db.select().from(encounterOdontograms).where(eq(encounterOdontograms.encounter_id, encounterId)).limit(1);
  if (!odonto)
    return [];
  const results = [];
  const effectiveAt = odonto.created_at || encounter.created_at;
  async function sendCodedExamObs({ sourceType, suffix, codeSystem, code, display, lookupCat, localValue }) {
    const mapped = await lookupDentalCode(lookupCat, localValue);
    if (!mapped)
      return;
    try {
      const id = await upsertAndSendObservation({
        encounterId,
        sourceType,
        buildPayloadFn: (satusehatId) => buildObservationPayload({
          satusehatId,
          identifierValue: `${encounterId}-${suffix}`,
          categoryCode: "exam",
          categoryDisplay: "Exam",
          codeSystem,
          code,
          display,
          patient,
          satusehatEncounterId: encounter.satusehat_encounter_id,
          effectiveDateTime: effectiveAt,
          performer: doctor,
          valueCodeableConcept: { coding: [mapped] }
        })
      });
      if (id)
        results.push({ source_type: sourceType, satusehat_id: id });
    } catch (err) {
      console.error(`SATUSEHAT ${sourceType} Observation error (${encounterId}):`, err);
    }
  }
  await sendCodedExamObs({
    sourceType: "torus_palatinus",
    suffix: "TORUS-PAL",
    codeSystem: SNOMED_SYSTEM,
    code: "46752004",
    display: "Torus palatinus",
    lookupCat: "torus_palatinus",
    localValue: odonto.torus_palatinus
  });
  await sendCodedExamObs({
    sourceType: "torus_mandibularis",
    suffix: "TORUS-MAND",
    codeSystem: SNOMED_SYSTEM,
    code: "11625007",
    display: "Torus mandibularis",
    lookupCat: "torus_mandibularis",
    localValue: odonto.torus_mandibularis
  });
  await sendCodedExamObs({
    sourceType: "palatum",
    suffix: "PALATUM",
    codeSystem: LOINC_SYSTEM,
    code: "32460-8",
    display: "Palate",
    lookupCat: "palatum",
    localValue: odonto.palatum
  });
  await sendCodedExamObs({
    sourceType: "occlusion",
    suffix: "OCCLUSION",
    codeSystem: SNOMED_SYSTEM,
    code: "25272006",
    display: "Occlusion of teeth",
    lookupCat: "occlusion",
    localValue: odonto.occlusi
  });
  if (odonto.diastema) {
    const isNone = odonto.diastema.trim().toLowerCase() === "tidak ada";
    try {
      const id = await upsertAndSendObservation({
        encounterId,
        sourceType: "diastema",
        buildPayloadFn: (satusehatId) => buildObservationPayload({
          satusehatId,
          identifierValue: `${encounterId}-DIASTEMA`,
          categoryCode: "exam",
          categoryDisplay: "Exam",
          codeSystem: SNOMED_SYSTEM,
          code: "734009000",
          display: "Diastema of teeth",
          patient,
          satusehatEncounterId: encounter.satusehat_encounter_id,
          effectiveDateTime: effectiveAt,
          performer: doctor,
          valueCodeableConcept: {
            coding: [{
              system: CLINICAL_TERM_SYSTEM,
              code: isNone ? "OV000086" : "OV000087",
              display: isNone ? "Tidak ada Diastema" : "Terdapat Diastema"
            }],
            ...isNone ? {} : { text: odonto.diastema }
          }
        })
      });
      if (id)
        results.push({ source_type: "diastema", satusehat_id: id });
    } catch (err) {
      console.error(`SATUSEHAT Diastema Observation error (${encounterId}):`, err);
    }
  }
  if (odonto.gigi_anomali) {
    const isNone = odonto.gigi_anomali.trim().toLowerCase() === "tidak ada";
    try {
      const id = await upsertAndSendObservation({
        encounterId,
        sourceType: "anomalous_teeth",
        buildPayloadFn: (satusehatId) => buildObservationPayload({
          satusehatId,
          identifierValue: `${encounterId}-ANOMALI`,
          categoryCode: "exam",
          categoryDisplay: "Exam",
          codeSystem: SNOMED_SYSTEM,
          code: "81256000",
          display: "Anomalous tooth",
          patient,
          satusehatEncounterId: encounter.satusehat_encounter_id,
          effectiveDateTime: effectiveAt,
          performer: doctor,
          valueCodeableConcept: {
            coding: [{
              system: CLINICAL_TERM_SYSTEM,
              code: isNone ? "OV000088" : "OV000089",
              display: isNone ? "Tidak ada Gigi Anomali" : "Terdapat Gigi Anomali"
            }],
            ...isNone ? {} : { text: odonto.gigi_anomali }
          }
        })
      });
      if (id)
        results.push({ source_type: "anomalous_teeth", satusehat_id: id });
    } catch (err) {
      console.error(`SATUSEHAT Anomalous Teeth Observation error (${encounterId}):`, err);
    }
  }
  const teeth = await db.select().from(odontogramTeeth).where(eq(odontogramTeeth.odontogram_id, odonto.id));
  if (teeth.length > 0) {
    const toothIds = teeth.map((t) => t.id);
    const allSurfaces = await db.select().from(odontogramSurfaces).where(inArray(odontogramSurfaces.tooth_id, toothIds));
    const allRestorations = await db.select().from(odontogramRestorations).where(inArray(odontogramRestorations.tooth_id, toothIds));
    const surfByTooth = /* @__PURE__ */ new Map();
    for (const s of allSurfaces) {
      if (!surfByTooth.has(s.tooth_id))
        surfByTooth.set(s.tooth_id, []);
      surfByTooth.get(s.tooth_id).push(s.surface);
    }
    const restByTooth = /* @__PURE__ */ new Map();
    for (const r of allRestorations) {
      if (!restByTooth.has(r.tooth_id))
        restByTooth.set(r.tooth_id, []);
      restByTooth.get(r.tooth_id).push(r);
    }
    let decayedCount = 0;
    let missingCount = 0;
    let filledCount = 0;
    for (const tooth of teeth) {
      const toothSurfaces = surfByTooth.get(tooth.id) || [];
      const toothRests = restByTooth.get(tooth.id) || [];
      if (tooth.keadaan === "car" || tooth.keadaan === "rrx" || tooth.keadaan === "rrx_en") {
        decayedCount++;
      }
      if (tooth.keadaan === "mis") {
        missingCount++;
      }
      if (tooth.keadaan === "cav" || toothRests.some((r) => FILLED_MATERIALS.has(r.bahan_restorasi) || r.restorasi === "Dental Filling")) {
        filledCount++;
      }
      const bodySiteCode = await lookupDentalCode("tooth", tooth.tooth_number);
      if (!bodySiteCode)
        continue;
      const components = [];
      for (const surf of toothSurfaces) {
        const mappedSurf = await lookupDentalCode("surface", surf);
        if (mappedSurf) {
          components.push({
            code: { coding: [{ system: LOINC_SYSTEM, code: "32889-8", display: "Surface [Identifier] Tooth" }] },
            valueCodeableConcept: { coding: [mappedSurf] }
          });
        }
      }
      if (tooth.keadaan) {
        const mappedKeadaan = await lookupDentalCode("keadaan", tooth.keadaan);
        if (mappedKeadaan) {
          components.push({
            code: { coding: [{ system: SNOMED_SYSTEM, code: "278544002", display: "Tooth finding" }] },
            valueCodeableConcept: { coding: [mappedKeadaan] }
          });
        }
      }
      for (const rest of toothRests) {
        if (rest.bahan_restorasi) {
          const mappedMat = await lookupDentalCode("bahan_restorasi", rest.bahan_restorasi);
          if (mappedMat) {
            components.push({
              code: { coding: [{ system: SNOMED_SYSTEM, code: "432680005", display: "Dental restoration material" }] },
              valueCodeableConcept: { coding: [mappedMat] }
            });
          }
        }
        if (rest.restorasi) {
          const mappedRest = await lookupDentalCode("restorasi", rest.restorasi);
          if (mappedRest) {
            components.push({
              code: { coding: [{ system: SNOMED_SYSTEM, code: "251335007", display: "Dental restoration" }] },
              valueCodeableConcept: { coding: [mappedRest] }
            });
          }
        }
      }
      if (tooth.bahan_protesa) {
        const mappedProstMat = await lookupDentalCode("bahan_protesa", tooth.bahan_protesa);
        if (mappedProstMat) {
          components.push({
            code: { coding: [{ system: SNOMED_SYSTEM, code: "256509009", display: "Dental prosthesis material" }] },
            valueCodeableConcept: { coding: [mappedProstMat] }
          });
        }
      }
      if (tooth.protesa) {
        const mappedProst = await lookupDentalCode("protesa", tooth.protesa);
        if (mappedProst) {
          components.push({
            code: { coding: [{ system: LOINC_SYSTEM, code: "34026-5", display: "Dental prosthesis" }] },
            valueCodeableConcept: { coding: [mappedProst] }
          });
        }
      }
      try {
        const id = await upsertAndSendObservation({
          encounterId,
          sourceType: "odontogram_tooth",
          sourceKey: String(tooth.id),
          buildPayloadFn: (satusehatId) => buildObservationPayload({
            satusehatId,
            identifierValue: tooth.id,
            categoryCode: "exam",
            categoryDisplay: "Exam",
            codeSystem: CLINICAL_TERM_SYSTEM,
            code: "OC000061",
            display: "Pemeriksaan Odontogram",
            patient,
            satusehatEncounterId: encounter.satusehat_encounter_id,
            effectiveDateTime: tooth.created_at || effectiveAt,
            performer: doctor,
            valueBoolean: true,
            bodySite: { coding: [bodySiteCode] },
            component: components
          })
        });
        if (id)
          results.push({ source_type: "odontogram_tooth", source_key: tooth.id, satusehat_id: id });
      } catch (err) {
        console.error(`SATUSEHAT Tooth Observation error (${tooth.tooth_number}):`, err);
      }
    }
    const dmfCounts = [
      { sourceType: "decayed_count", suffix: "DECAYED", code: "251319000", display: "Decayed tooth count", value: decayedCount },
      { sourceType: "missing_count", suffix: "MISSING", code: "251317003", display: "Missing tooth count", value: missingCount },
      { sourceType: "filled_count", suffix: "FILLED", code: "251318008", display: "Filled tooth count", value: filledCount }
    ];
    for (const item of dmfCounts) {
      try {
        const id = await upsertAndSendObservation({
          encounterId,
          sourceType: item.sourceType,
          buildPayloadFn: (satusehatId) => buildObservationPayload({
            satusehatId,
            identifierValue: `${encounterId}-${item.suffix}`,
            categoryCode: "exam",
            categoryDisplay: "Exam",
            codeSystem: SNOMED_SYSTEM,
            code: item.code,
            display: item.display,
            patient,
            satusehatEncounterId: encounter.satusehat_encounter_id,
            effectiveDateTime: effectiveAt,
            performer: doctor,
            valueInteger: item.value
          })
        });
        if (id)
          results.push({ source_type: item.sourceType, satusehat_id: id });
      } catch (err) {
        console.error(`SATUSEHAT ${item.sourceType} Observation error (${encounterId}):`, err);
      }
    }
  }
  return results;
}
const EDUCATION_CODE_MAP = new Map(EDUCATION_CODES.map((e) => [e.key, e]));
async function resolveEncounterLocation(encounter) {
  if (encounter?.location_id) {
    const [loc] = await db.select().from(locations).where(eq(locations.id, encounter.location_id)).limit(1);
    if (loc)
      return loc;
  }
  const [firstLoc] = await db.select().from(locations).orderBy(asc(locations.created_at)).limit(1);
  return firstLoc || (private_env.SATUSEHAT_LOCATION_ID ? { id: private_env.SATUSEHAT_LOCATION_ID, name: private_env.SATUSEHAT_LOCATION_NAME || "Poli Gigi" } : null);
}
function buildProcedurePayload({
  satusehatId = null,
  identifierValue,
  status = "completed",
  categoryCoding = null,
  codeSystem,
  code,
  display,
  patient,
  satusehatEncounterId,
  performedDateTime,
  performer,
  location = null,
  reasonCode = null,
  bodySite = null,
  orgId = SATUSEHAT_ORG_ID
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number || !satusehatEncounterId || !performer?.ihs_practitioner_id) {
    throw new Error("Patient ihs_number, satusehatEncounterId, and performer ihs_practitioner_id are required for Procedure");
  }
  if (!code || !display) {
    throw new Error("Procedure code and display are required");
  }
  const payload = {
    resourceType: "Procedure",
    ...satusehatId ? { id: String(satusehatId) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/procedure/${orgId}`,
        use: "official",
        value: String(identifierValue)
      }
    ],
    status: status || "completed",
    code: {
      coding: [
        {
          system: codeSystem,
          code: String(code),
          display
        }
      ]
    },
    subject: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    encounter: {
      reference: `Encounter/${satusehatEncounterId}`
    },
    performedDateTime: formatSatusehatUtcTimestamp(performedDateTime),
    performer: [
      {
        actor: {
          reference: `Practitioner/${performer.ihs_practitioner_id}`,
          display: performer.name
        }
      }
    ]
  };
  if (categoryCoding) {
    payload.category = { coding: [categoryCoding] };
  }
  if (location?.id) {
    payload.location = {
      reference: `Location/${location.id}`,
      display: location.name || "Poli Gigi"
    };
  }
  if (reasonCode?.code && reasonCode?.display) {
    payload.reasonCode = [
      {
        coding: [
          {
            system: "http://hl7.org/fhir/sid/icd-10",
            code: String(reasonCode.code),
            display: reasonCode.display
          }
        ]
      }
    ];
  }
  if (Array.isArray(bodySite) && bodySite.length > 0) {
    payload.bodySite = bodySite;
  }
  return payload;
}
async function syncEncounterProceduresToSatusehat(encounterId) {
  if (!encounterId)
    return [];
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id)
    return [];
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  if (!doctor?.ihs_practitioner_id)
    return [];
  const location = await resolveEncounterLocation(encounter);
  const results = [];
  const odontoList = await db.select({ id: encounterOdontograms.id }).from(encounterOdontograms).where(eq(encounterOdontograms.encounter_id, encounterId)).limit(1);
  const teeth = odontoList.length > 0 ? await db.select({
    id: odontogramTeeth.id,
    tooth_number: odontogramTeeth.tooth_number
  }).from(odontogramTeeth).where(eq(odontogramTeeth.odontogram_id, odontoList[0].id)) : [];
  if (teeth.length > 0) {
    const toothIds = teeth.map((t) => t.id);
    const toothNumberById = new Map(teeth.map((t) => [t.id, t.tooth_number]));
    const performerUsers = alias(users, "proc_performers");
    const procRows = await db.select({
      id: odontogramProcedures.id,
      tooth_id: odontogramProcedures.tooth_id,
      icd9cm_id: odontogramProcedures.icd9cm_id,
      status: odontogramProcedures.status,
      performed_at: odontogramProcedures.performed_at,
      satusehat_id: odontogramProcedures.satusehat_id,
      created_at: odontogramProcedures.created_at,
      codeSystem: terminologyMaster.system,
      code: terminologyMaster.code,
      display: terminologyMaster.display,
      performer_ihs_id: performerUsers.ihs_practitioner_id,
      performer_name: performerUsers.name
    }).from(odontogramProcedures).leftJoin(terminologyMaster, eq(odontogramProcedures.icd9cm_id, terminologyMaster.id)).leftJoin(performerUsers, eq(odontogramProcedures.performed_by, performerUsers.id)).where(inArray(odontogramProcedures.tooth_id, toothIds)).orderBy(asc(odontogramProcedures.created_at));
    if (procRows.length > 0) {
      const diagRows = await db.select({
        tooth_id: odontogramDiagnoses.tooth_id,
        is_primary: odontogramDiagnoses.is_primary,
        created_at: odontogramDiagnoses.created_at,
        code: terminologyMaster.code,
        display: terminologyMaster.display
      }).from(odontogramDiagnoses).leftJoin(terminologyMaster, eq(odontogramDiagnoses.icd10_id, terminologyMaster.id)).where(inArray(odontogramDiagnoses.tooth_id, toothIds)).orderBy(desc(odontogramDiagnoses.is_primary), asc(odontogramDiagnoses.created_at));
      const primaryDiagByTooth = /* @__PURE__ */ new Map();
      for (const d of diagRows) {
        if (d.code && d.display && !primaryDiagByTooth.has(d.tooth_id)) {
          primaryDiagByTooth.set(d.tooth_id, { code: d.code, display: d.display });
        }
      }
      const groups = /* @__PURE__ */ new Map();
      for (const row of procRows) {
        if (row.codeSystem !== "ICD-9-CM" || !row.code || !row.display) {
          console.warn(`Skipping SATUSEHAT Procedure sync (${row.id}): missing ICD-9-CM terminology`);
          continue;
        }
        const toothNum = toothNumberById.get(row.tooth_id);
        const existing = groups.get(row.icd9cm_id);
        if (!existing) {
          groups.set(row.icd9cm_id, {
            icd9cm_id: row.icd9cm_id,
            code: row.code,
            display: row.display,
            status: row.status || "completed",
            performedDateTime: row.performed_at || row.created_at,
            satusehat_id: row.satusehat_id || null,
            performer: row.performer_ihs_id ? { ihs_practitioner_id: row.performer_ihs_id, name: row.performer_name } : doctor,
            reasonCode: primaryDiagByTooth.get(row.tooth_id) || null,
            rowIds: [row.id],
            toothNumbers: toothNum ? [toothNum] : []
          });
        } else {
          existing.rowIds.push(row.id);
          if (!existing.satusehat_id && row.satusehat_id)
            existing.satusehat_id = row.satusehat_id;
          if (!existing.reasonCode && primaryDiagByTooth.get(row.tooth_id)) {
            existing.reasonCode = primaryDiagByTooth.get(row.tooth_id);
          }
          if (toothNum && !existing.toothNumbers.includes(toothNum))
            existing.toothNumbers.push(toothNum);
        }
      }
      for (const group of groups.values()) {
        const bodySite = [];
        for (const toothNum of group.toothNumbers) {
          const mappedTooth = await lookupDentalCode("tooth", toothNum);
          if (mappedTooth) {
            bodySite.push({ coding: [mappedTooth] });
          }
        }
        try {
          const payload = buildProcedurePayload({
            satusehatId: group.satusehat_id,
            identifierValue: `${encounterId}-${group.code}`,
            status: group.status,
            codeSystem: "http://hl7.org/fhir/sid/icd-9-cm",
            code: group.code,
            display: group.display,
            patient,
            satusehatEncounterId: encounter.satusehat_encounter_id,
            performedDateTime: group.performedDateTime,
            performer: group.performer,
            location,
            reasonCode: group.reasonCode,
            bodySite
          });
          const synced = await sendFhirResource("Procedure", payload);
          const procedureId = synced?.id || group.satusehat_id;
          if (procedureId) {
            await db.update(odontogramProcedures).set({
              satusehat_id: procedureId,
              satusehat_sent_at: /* @__PURE__ */ new Date()
            }).where(inArray(odontogramProcedures.id, group.rowIds));
            results.push({ icd9cm_id: group.icd9cm_id, satusehat_id: procedureId });
          }
        } catch (err) {
          console.error(`SATUSEHAT Procedure sync error (${group.code}):`, err);
        }
      }
    }
  }
  const soapPerfUsers = alias(users, "soap_proc_performers");
  const soapProcRows = await db.select({
    id: encounterProcedures.id,
    icd9cm_id: encounterProcedures.icd9cm_id,
    status: encounterProcedures.status,
    performed_at: encounterProcedures.performed_at,
    satusehat_id: encounterProcedures.satusehat_id,
    created_at: encounterProcedures.created_at,
    codeSystem: terminologyMaster.system,
    code: terminologyMaster.code,
    display: terminologyMaster.display,
    performer_ihs_id: soapPerfUsers.ihs_practitioner_id,
    performer_name: soapPerfUsers.name
  }).from(encounterProcedures).leftJoin(terminologyMaster, eq(encounterProcedures.icd9cm_id, terminologyMaster.id)).leftJoin(soapPerfUsers, eq(encounterProcedures.performed_by, soapPerfUsers.id)).where(eq(encounterProcedures.encounter_id, encounterId)).orderBy(asc(encounterProcedures.created_at));
  if (soapProcRows.length > 0) {
    const primarySoapDiag = await getPrimaryDiagnosisForEncounter(encounterId);
    for (const row of soapProcRows) {
      if (row.codeSystem !== "ICD-9-CM" || !row.code || !row.display)
        continue;
      try {
        const payload = buildProcedurePayload({
          satusehatId: row.satusehat_id,
          identifierValue: `${encounterId}-${row.code}`,
          status: row.status || "completed",
          codeSystem: "http://hl7.org/fhir/sid/icd-9-cm",
          code: row.code,
          display: row.display,
          patient,
          satusehatEncounterId: encounter.satusehat_encounter_id,
          performedDateTime: row.performed_at || row.created_at,
          performer: row.performer_ihs_id ? { ihs_practitioner_id: row.performer_ihs_id, name: row.performer_name } : doctor,
          location,
          reasonCode: primarySoapDiag,
          bodySite: []
        });
        const synced = await sendFhirResource("Procedure", payload);
        const procedureId = synced?.id || row.satusehat_id;
        if (procedureId) {
          await db.update(encounterProcedures).set({
            satusehat_id: procedureId,
            satusehat_sent_at: /* @__PURE__ */ new Date()
          }).where(eq(encounterProcedures.id, row.id));
          results.push({ icd9cm_id: row.icd9cm_id, satusehat_id: procedureId });
        }
      } catch (err) {
        console.error(`SATUSEHAT SOAP Procedure sync error (${row.code}):`, err);
      }
    }
  }
  return results;
}
async function syncEncounterEducationToSatusehat(encounterId) {
  if (!encounterId)
    return [];
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id)
    return [];
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const [doctor] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  if (!doctor?.ihs_practitioner_id)
    return [];
  const rows = await db.select().from(encounterEducation).where(eq(encounterEducation.encounter_id, encounterId));
  const results = [];
  for (const row of rows) {
    const eduMeta = EDUCATION_CODE_MAP.get(row.education_key);
    if (!eduMeta)
      continue;
    try {
      const payload = buildProcedurePayload({
        satusehatId: row.satusehat_id,
        identifierValue: `${encounterId}-EDU-${row.education_key}`,
        status: "completed",
        categoryCoding: {
          system: SNOMED_SYSTEM,
          code: "409073007",
          display: "Education"
        },
        codeSystem: eduMeta.system,
        code: eduMeta.code,
        display: eduMeta.display,
        patient,
        satusehatEncounterId: encounter.satusehat_encounter_id,
        performedDateTime: row.created_at,
        performer: doctor
      });
      const synced = await sendFhirResource("Procedure", payload);
      const procedureId = synced?.id || row.satusehat_id;
      if (procedureId) {
        await db.update(encounterEducation).set({
          satusehat_id: procedureId,
          satusehat_sent_at: /* @__PURE__ */ new Date()
        }).where(eq(encounterEducation.id, row.id));
        results.push({ education_key: row.education_key, satusehat_id: procedureId });
      }
    } catch (err) {
      console.error(`SATUSEHAT Education Procedure sync error (${row.education_key}):`, err);
    }
  }
  return results;
}
function buildServiceRequestPayload({
  referral,
  encounter,
  patient,
  requester = null,
  performer = null,
  primaryDiagnosis = null,
  orgId = SATUSEHAT_ORG_ID,
  emergencyContact = private_env.SATUSEHAT_EMERGENCY_CONTACT
}) {
  if (!orgId) {
    throw new Error("SATUSEHAT_ORG_ID env variable is missing");
  }
  if (!patient?.ihs_number || !encounter?.satusehat_encounter_id) {
    throw new Error("Patient ihs_number and satusehat_encounter_id are required for ServiceRequest");
  }
  const followUpType = referral.follow_up_type || "control";
  const followUpCoding = FOLLOW_UP_CODES[followUpType];
  if (!followUpCoding?.code) {
    throw new Error(`No SATUSEHAT ServiceRequest coding configured for follow_up_type="${followUpType}"`);
  }
  const occurrenceDate = referral.occurrence_date || referral.referral_date;
  if (!occurrenceDate) {
    throw new Error("occurrenceDateTime (occurrence_date or referral_date) is required for ServiceRequest");
  }
  const payload = {
    resourceType: "ServiceRequest",
    ...referral.satusehat_id ? { id: String(referral.satusehat_id) } : {},
    identifier: [
      {
        system: `http://sys-ids.kemkes.go.id/servicerequest/${orgId}`,
        use: "official",
        value: String(referral.id)
      }
    ],
    status: referral.status || "active",
    intent: "original-order",
    priority: "routine",
    code: {
      coding: [followUpCoding]
    },
    subject: {
      reference: `Patient/${patient.ihs_number}`,
      display: patient.nama_lengkap
    },
    encounter: {
      reference: `Encounter/${encounter.satusehat_encounter_id}`
    },
    occurrenceDateTime: formatSatusehatUtcTimestamp(
      /^\d{4}-\d{2}-\d{2}$/.test(String(occurrenceDate).trim()) ? `${String(occurrenceDate).trim()}T00:00:00+07:00` : occurrenceDate
    ),
    authoredOn: formatSatusehatUtcTimestamp(referral.created_at)
  };
  if (requester?.ihs_practitioner_id) {
    payload.requester = {
      reference: `Practitioner/${requester.ihs_practitioner_id}`,
      display: requester.name
    };
  }
  if (performer?.ihs_practitioner_id) {
    payload.performer = [
      {
        reference: `Practitioner/${performer.ihs_practitioner_id}`,
        display: performer.name
      }
    ];
  }
  if (primaryDiagnosis?.code && primaryDiagnosis?.display) {
    payload.reasonCode = [
      {
        coding: [
          {
            system: "http://hl7.org/fhir/sid/icd-10",
            code: String(primaryDiagnosis.code),
            display: primaryDiagnosis.display
          }
        ]
      }
    ];
  }
  const baseInstruction = referral.patient_instruction ? String(referral.patient_instruction).trim() : "";
  if (baseInstruction || emergencyContact) {
    const parts = [];
    if (baseInstruction)
      parts.push(baseInstruction);
    if (emergencyContact)
      parts.push(`Dalam keadaan darurat dapat menghubungi klinik di nomor ${emergencyContact}`);
    payload.patientInstruction = parts.join(" ");
  }
  if (referral.note && String(referral.note).trim().length > 0) {
    payload.note = [{ text: String(referral.note).trim() }];
  }
  return payload;
}
async function syncEncounterReferralsToSatusehat(encounterId) {
  if (!encounterId)
    return [];
  const [encounter] = await db.select().from(encounters).where(eq(encounters.id, encounterId)).limit(1);
  if (!encounter || !encounter.send_to_satusehat || !encounter.satusehat_encounter_id)
    return [];
  const [patient] = await db.select().from(patients).where(eq(patients.id, encounter.patient_id)).limit(1);
  if (!patient?.ihs_number)
    return [];
  const [requester] = await db.select().from(users).where(eq(users.id, encounter.doctor_id)).limit(1);
  const primaryDiagnosis = await getPrimaryDiagnosisForEncounter(encounterId);
  const rows = await db.select().from(encounterReferrals).where(eq(encounterReferrals.encounter_id, encounterId));
  const results = [];
  for (const row of rows) {
    const followUpType = row.follow_up_type || "control";
    if (!FOLLOW_UP_CODES[followUpType]?.code) {
      console.warn(`Skipping SATUSEHAT ServiceRequest sync (${row.id}): no code configured for follow_up_type="${followUpType}"`);
      continue;
    }
    let performer = null;
    if (row.target_doctor_id) {
      const [targetDoc] = await db.select().from(users).where(eq(users.id, row.target_doctor_id)).limit(1);
      if (targetDoc?.ihs_practitioner_id)
        performer = targetDoc;
    } else if (row.doctor_code) {
      const [matchedDoc] = await db.select().from(users).where(eq(users.doctor_code, row.doctor_code)).limit(1);
      if (matchedDoc?.ihs_practitioner_id)
        performer = matchedDoc;
    }
    try {
      const payload = buildServiceRequestPayload({
        referral: row,
        encounter,
        patient,
        requester,
        performer,
        primaryDiagnosis
      });
      const synced = await sendFhirResource("ServiceRequest", payload);
      const srId = synced?.id || row.satusehat_id;
      if (srId) {
        await db.update(encounterReferrals).set({
          satusehat_id: srId,
          satusehat_sent_at: /* @__PURE__ */ new Date()
        }).where(eq(encounterReferrals.id, row.id));
        results.push({ id: row.id, satusehat_id: srId });
      }
    } catch (err) {
      console.error(`SATUSEHAT ServiceRequest sync error (${row.id}):`, err);
    }
  }
  return results;
}

export { searchPatientIhsNumber as a, syncEncounterToSatusehat as b, syncEncounterChiefComplaintCondition as c, syncPatientDiseaseHistoryConditions as d, syncPatientMedicationsToSatusehat as e, syncEncounterAnamnesisObservations as f, syncEncounterDiagnosisConditions as g, syncEncounterPrescriptionsToSatusehat as h, syncEncounterOdontogramObservations as i, syncEncounterProceduresToSatusehat as j, syncEncounterEducationToSatusehat as k, syncEncounterReferralsToSatusehat as l, searchKFA as m, refreshSatusehatToken as r, syncPatientAllergiesToSatusehat as s };
//# sourceMappingURL=satusehat-9041ae48.js.map
