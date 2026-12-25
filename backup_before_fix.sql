--
-- PostgreSQL database dump
--

\restrict qO49c4xo5moKHcC3D6IU7opVPTjVhdIYscwRxuegiepb5G6Dbb2dVrCSPa07itH

-- Dumped from database version 16.15
-- Dumped by pg_dump version 16.15

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: drizzle; Type: SCHEMA; Schema: -; Owner: oratio
--

CREATE SCHEMA drizzle;


ALTER SCHEMA drizzle OWNER TO oratio;

--
-- Name: blood_type; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.blood_type AS ENUM (
    'A',
    'B',
    'AB',
    'O'
);


ALTER TYPE public.blood_type OWNER TO oratio;

--
-- Name: citizenship; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.citizenship AS ENUM (
    'WNI',
    'WNA'
);


ALTER TYPE public.citizenship OWNER TO oratio;

--
-- Name: encounter_status; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.encounter_status AS ENUM (
    'Planned',
    'In Progress',
    'On Hold',
    'Discharged',
    'Completed',
    'Cancelled',
    'Discontinued'
);


ALTER TYPE public.encounter_status OWNER TO oratio;

--
-- Name: form_mode; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.form_mode AS ENUM (
    'SOAP',
    'SOAP_WHO'
);


ALTER TYPE public.form_mode OWNER TO oratio;

--
-- Name: gender; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.gender AS ENUM (
    'male',
    'female'
);


ALTER TYPE public.gender OWNER TO oratio;

--
-- Name: marital_status; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.marital_status AS ENUM (
    'S',
    'M',
    'W',
    'D'
);


ALTER TYPE public.marital_status OWNER TO oratio;

--
-- Name: payment_mode; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.payment_mode AS ENUM (
    'NORMAL',
    'VOUCHER'
);


ALTER TYPE public.payment_mode OWNER TO oratio;

--
-- Name: rhesus; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.rhesus AS ENUM (
    '+',
    '-'
);


ALTER TYPE public.rhesus OWNER TO oratio;

--
-- Name: role; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.role AS ENUM (
    'admin',
    'kasir',
    'dokter',
    'suster'
);


ALTER TYPE public.role OWNER TO oratio;

--
-- Name: status_history_status; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.status_history_status AS ENUM (
    'Arrived',
    'In Progress',
    'Finished'
);


ALTER TYPE public.status_history_status OWNER TO oratio;

--
-- Name: terminology_system; Type: TYPE; Schema: public; Owner: oratio
--

CREATE TYPE public.terminology_system AS ENUM (
    'SNOMED',
    'ICD-10',
    'ICD-9-CM',
    'KFA'
);


ALTER TYPE public.terminology_system OWNER TO oratio;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: __drizzle_migrations; Type: TABLE; Schema: drizzle; Owner: oratio
--

CREATE TABLE drizzle.__drizzle_migrations (
    id integer NOT NULL,
    hash text NOT NULL,
    created_at bigint
);


ALTER TABLE drizzle.__drizzle_migrations OWNER TO oratio;

--
-- Name: __drizzle_migrations_id_seq; Type: SEQUENCE; Schema: drizzle; Owner: oratio
--

CREATE SEQUENCE drizzle.__drizzle_migrations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE drizzle.__drizzle_migrations_id_seq OWNER TO oratio;

--
-- Name: __drizzle_migrations_id_seq; Type: SEQUENCE OWNED BY; Schema: drizzle; Owner: oratio
--

ALTER SEQUENCE drizzle.__drizzle_migrations_id_seq OWNED BY drizzle.__drizzle_migrations.id;


--
-- Name: auth_audit_logs; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.auth_audit_logs (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid,
    event_type character varying(50) NOT NULL,
    ip_address character varying(45),
    user_agent text,
    details text,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.auth_audit_logs OWNER TO oratio;

--
-- Name: chat_conversations; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.chat_conversations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    participant_a uuid NOT NULL,
    participant_b uuid NOT NULL,
    last_message_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.chat_conversations OWNER TO oratio;

--
-- Name: chat_messages; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.chat_messages (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    conversation_id uuid NOT NULL,
    sender_id uuid NOT NULL,
    content text NOT NULL,
    read_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.chat_messages OWNER TO oratio;

--
-- Name: doctor_items; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.doctor_items (
    doctor_id uuid NOT NULL,
    item_id uuid NOT NULL
);


ALTER TABLE public.doctor_items OWNER TO oratio;

--
-- Name: doctor_suster; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.doctor_suster (
    doctor_id uuid NOT NULL,
    suster_id uuid NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.doctor_suster OWNER TO oratio;

--
-- Name: documents; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.documents (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    patient_id character varying(10),
    encounter_id character varying(30),
    document_type character varying(50),
    file_name character varying(255) NOT NULL,
    file_path text NOT NULL,
    mime_type character varying(100),
    file_size bigint,
    uploaded_by uuid,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.documents OWNER TO oratio;

--
-- Name: encounter_items; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.encounter_items (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    encounter_id character varying(30) NOT NULL,
    item_id uuid NOT NULL,
    quantity integer DEFAULT 1 NOT NULL,
    price_at_time integer NOT NULL,
    subtotal integer NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.encounter_items OWNER TO oratio;

--
-- Name: encounter_odontograms; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.encounter_odontograms (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    encounter_id character varying(30) NOT NULL,
    dentition_type character varying(10),
    occlusi character varying(20),
    torus_palatinus character varying(20),
    torus_mandibularis character varying(30),
    palatum character varying(20),
    diastema text,
    gigi_anomali text,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.encounter_odontograms OWNER TO oratio;

--
-- Name: encounter_prescriptions; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.encounter_prescriptions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    encounter_id character varying(30) NOT NULL,
    terminology_id uuid,
    dosage_form text,
    dosage text,
    quantity integer,
    instruction text,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.encounter_prescriptions OWNER TO oratio;

--
-- Name: encounter_referrals; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.encounter_referrals (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    encounter_id character varying(30) NOT NULL,
    doctor_code character varying(10) NOT NULL,
    referral_date date NOT NULL,
    note text,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    satusehat_id uuid
);


ALTER TABLE public.encounter_referrals OWNER TO oratio;

--
-- Name: encounters; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.encounters (
    id character varying(30) NOT NULL,
    patient_id character varying(10) NOT NULL,
    kasir_id uuid,
    doctor_id uuid NOT NULL,
    queue_number integer,
    form_mode public.form_mode DEFAULT 'SOAP'::public.form_mode,
    status public.encounter_status DEFAULT 'Planned'::public.encounter_status NOT NULL,
    encounter_reason_id uuid,
    reason_type character varying(15),
    subjective text,
    objective text,
    assessment text,
    plan text,
    resep text,
    keterangan text,
    encounter_referral_id uuid,
    soap_document_id uuid,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    send_to_satusehat boolean DEFAULT false NOT NULL,
    satusehat_encounter_id uuid,
    satusehat_status character varying(20),
    location_id uuid,
    satusehat_sent_at timestamp without time zone,
    satusehat_chief_complaint_id uuid
);


ALTER TABLE public.encounters OWNER TO oratio;

--
-- Name: items; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.items (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    kode_item character varying(50) NOT NULL,
    name character varying(255) NOT NULL,
    price numeric(12,2) NOT NULL,
    item_group character varying(50),
    denomination character varying(50),
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.items OWNER TO oratio;

--
-- Name: locations; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.locations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    code character varying(50) NOT NULL,
    name text NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.locations OWNER TO oratio;

--
-- Name: notification_reads; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.notification_reads (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    notification_id uuid NOT NULL,
    user_id uuid NOT NULL,
    read_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.notification_reads OWNER TO oratio;

--
-- Name: notifications; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.notifications (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title character varying(255) NOT NULL,
    description text NOT NULL,
    created_by uuid NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.notifications OWNER TO oratio;

--
-- Name: odontogram_diagnoses; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.odontogram_diagnoses (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    tooth_id uuid NOT NULL,
    icd10_id uuid NOT NULL,
    is_primary boolean DEFAULT false NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    satusehat_id uuid,
    diagnosis_role character varying(20),
    satusehat_sent_at timestamp without time zone
);


ALTER TABLE public.odontogram_diagnoses OWNER TO oratio;

--
-- Name: odontogram_procedures; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.odontogram_procedures (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    tooth_id uuid NOT NULL,
    icd9cm_id uuid NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.odontogram_procedures OWNER TO oratio;

--
-- Name: odontogram_restoration_surfaces; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.odontogram_restoration_surfaces (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    restoration_id uuid NOT NULL,
    surface_id uuid NOT NULL
);


ALTER TABLE public.odontogram_restoration_surfaces OWNER TO oratio;

--
-- Name: odontogram_restorations; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.odontogram_restorations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    tooth_id uuid NOT NULL,
    restorasi text,
    bahan_restorasi text,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.odontogram_restorations OWNER TO oratio;

--
-- Name: odontogram_surfaces; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.odontogram_surfaces (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    tooth_id uuid NOT NULL,
    surface character varying(1) NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.odontogram_surfaces OWNER TO oratio;

--
-- Name: odontogram_teeth; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.odontogram_teeth (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    odontogram_id uuid NOT NULL,
    tooth_number character varying(5) NOT NULL,
    keadaan text,
    protesa text,
    bahan_protesa text,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.odontogram_teeth OWNER TO oratio;

--
-- Name: patient_allergy; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.patient_allergy (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    patient_id character varying(10) NOT NULL,
    substance_id uuid,
    reaction character varying(50),
    reaction_display text,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    category character varying(30),
    satusehat_id uuid,
    recorded_by uuid,
    satusehat_sent_at timestamp without time zone
);


ALTER TABLE public.patient_allergy OWNER TO oratio;

--
-- Name: patient_disease_history; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.patient_disease_history (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    patient_id character varying(10) NOT NULL,
    terminology_id uuid,
    type character varying(20) NOT NULL,
    description text,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    encounter_id character varying(30),
    satusehat_id uuid,
    satusehat_sent_at timestamp without time zone
);


ALTER TABLE public.patient_disease_history OWNER TO oratio;

--
-- Name: patient_medication; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.patient_medication (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    patient_id character varying(10) NOT NULL,
    terminology_id uuid,
    dosage_form text,
    dosage text,
    note text,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.patient_medication OWNER TO oratio;

--
-- Name: patients; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.patients (
    id character varying(10) NOT NULL,
    nik character varying(20),
    nama_lengkap text NOT NULL,
    birth_date date NOT NULL,
    birthplace text,
    gender public.gender,
    nomor_kk character varying(20),
    address text,
    province text,
    city text,
    district text,
    village text,
    rt character varying(5),
    rw character varying(5),
    handphone character varying(20),
    email text,
    marital_status public.marital_status,
    citizenship public.citizenship DEFAULT 'WNI'::public.citizenship,
    blood_type public.blood_type,
    rhesus public.rhesus,
    pregnancy_status boolean DEFAULT false,
    tekanan_darah character varying(20),
    profile_document_id uuid,
    kasir_id uuid,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    ihs_number character varying(30),
    ihs_lookup_status character varying(20),
    ihs_checked_at timestamp without time zone
);


ALTER TABLE public.patients OWNER TO oratio;

--
-- Name: payments; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.payments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    encounter_id character varying(30) NOT NULL,
    payment_mode public.payment_mode DEFAULT 'NORMAL'::public.payment_mode NOT NULL,
    discount_percent numeric(5,2) DEFAULT '0'::numeric,
    discount_amount integer DEFAULT 0,
    total_sales integer NOT NULL,
    net_sales integer NOT NULL,
    total_paid integer NOT NULL,
    payment_type character varying(50) NOT NULL,
    card_number character varying(30),
    reference_number character varying(50),
    note text,
    proof_document_id uuid,
    doctor_id uuid NOT NULL,
    cashier_id uuid NOT NULL,
    paid_at timestamp without time zone DEFAULT now() NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.payments OWNER TO oratio;

--
-- Name: refresh_tokens; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.refresh_tokens (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    family_id uuid NOT NULL,
    token_hash text NOT NULL,
    expires_at timestamp without time zone NOT NULL,
    revoked_at timestamp without time zone,
    replaced_at timestamp without time zone,
    replaced_by_id uuid,
    user_agent text,
    ip_address character varying(45),
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.refresh_tokens OWNER TO oratio;

--
-- Name: shifts; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.shifts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    day_of_week integer NOT NULL,
    start_time time without time zone NOT NULL,
    end_time time without time zone NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.shifts OWNER TO oratio;

--
-- Name: status_history; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.status_history (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    encounter_id character varying(30) NOT NULL,
    status public.status_history_status NOT NULL,
    start_at timestamp without time zone DEFAULT now() NOT NULL,
    end_at timestamp without time zone,
    created_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.status_history OWNER TO oratio;

--
-- Name: terminology_master; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.terminology_master (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    system public.terminology_system NOT NULL,
    code character varying(30) NOT NULL,
    display text NOT NULL
);


ALTER TABLE public.terminology_master OWNER TO oratio;

--
-- Name: users; Type: TABLE; Schema: public; Owner: oratio
--

CREATE TABLE public.users (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    username character varying(50) NOT NULL,
    password_hash text NOT NULL,
    role public.role NOT NULL,
    doctor_code character varying(5),
    profile_image_url text,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    ihs_practitioner_id character varying(30)
);


ALTER TABLE public.users OWNER TO oratio;

--
-- Name: __drizzle_migrations id; Type: DEFAULT; Schema: drizzle; Owner: oratio
--

ALTER TABLE ONLY drizzle.__drizzle_migrations ALTER COLUMN id SET DEFAULT nextval('drizzle.__drizzle_migrations_id_seq'::regclass);


--
-- Data for Name: __drizzle_migrations; Type: TABLE DATA; Schema: drizzle; Owner: oratio
--

COPY drizzle.__drizzle_migrations (id, hash, created_at) FROM stdin;
1	607b8c2a9d71386f7e6bd011b284128b36e9e482a7341c3ce32b54c73a37491a	1780073633209
2	078c5623500fdf50f79f57403c34f402f086af4871899b85942609d3e79ea357	1784052446765
3	f5c4be393ff51f56c2831f8d1b8086ba73914de910fe77f974a34382760eaef0	1785600403628
4	65ef119aac07f48bb19c6cbb04c8de1f27316ec91a657265dcc31e3ea61cd0f3	1786087809989
5	ea3549c2efae49434d8ee95b573cacc44ec7623c0775ffa8846c53f11542a8e7	1787065261236
6	f77b5acf06dd6ec659753d707d59b9aba21732d0512d6412e6f562bfb37ced07	1796488254808
7	e4cffc26d33f8737f3ed57a860455ec04722059c517f6d8fc871813a203a593b	1796644902736
8	59ab08005d1e2242e3dfb83d10f3f2dc04cdd10e6a82c55f74f585deba1b71b9	1796995341598
9	38145bb2f4c645402a40103f17e613d4e63c0734e5bc7a82a93b86347236b4b1	1797078586996
10	fe94124a1e3c34c6643af946fe0166abc2cc1cce74caeded6db6d1ce849d372f	1797163200000
\.


--
-- Data for Name: auth_audit_logs; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.auth_audit_logs (id, user_id, event_type, ip_address, user_agent, details, created_at) FROM stdin;
b6c82a50-d07e-4e36-8b47-5602115955aa	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 15:54:16.169334
1a04e847-7f03-4899-a506-6a3c00c7e6e9	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 15:54:52.32048
ae8af102-f1b5-47ec-958e-7bdcacb7a2a0	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 15:54:55.709221
2eded278-c1b5-4baf-a97c-9d34442df056	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 15:56:53.41069
3b09e924-d683-4c04-90ea-69647604b85c	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 15:56:58.184415
adbaef34-7cc5-4650-91b6-56c76a706265	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 15:57:40.088264
8a371e76-dab6-46fd-aa8a-fc40ed652da6	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 15:57:42.153174
04883d02-d013-4837-bf85-70c7ffa080e5	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:00:36.580443
9e690340-dded-4f5a-b239-5e85554b6f17	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:00:41.439938
41da0dfb-b3ca-45c1-af77-a690548b697f	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:01:01.129877
0a92fcc2-73d3-4600-80f0-cefda69beaaf	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:01:02.945409
e5a2526a-fa20-4f9f-9888-b866dc414036	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:04:54.509115
977021ed-9510-4a2b-a792-9a7e59a4a868	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:04:56.925917
28ad5466-e5b3-4780-af03-750c2287d12c	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:05:10.44676
8893d0e6-736e-4d33-a518-7e67e6138955	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:05:13.631765
79dcc925-660e-4b65-8c5d-1f90896aaff5	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:06:19.745469
36f9b9c1-fc68-4237-9cf6-dcdab7703705	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:06:23.670976
7b7ade86-4a1a-443c-9009-c36fcfee406c	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:06:36.858376
75e249a0-b7fc-4dca-8657-eecad140ccbd	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:06:39.657972
dffa5b1f-f226-4d0f-aaea-7eeec287df7c	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:10:03.590484
c610e0c7-75b6-4312-b0c4-6fc50aa438a3	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:10:06.163928
496c7117-4512-4dc1-943f-bda904df503d	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:11:01.773431
a4f2ce76-778e-493d-bcd5-5c1601fb9c44	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:11:06.404368
c537c395-fa2d-4d61-b56c-ee341b1f736a	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:15:52.599764
b5333f6c-e9e7-4d9f-bbfb-6695eb693517	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:15:56.270689
972f3210-3ed9-49a3-ab67-e18166f93760	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:18:22.334382
98ef285d-f9ef-4aeb-a24d-851eb8069beb	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:18:26.163336
0fb2a769-b6ce-4660-baa2-79921ea53691	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:19:38.471854
82f6a1aa-d55f-4c70-810f-a6dba4815c62	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:19:41.793705
fe662598-b034-4a76-bbc9-08fb52d8c80b	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:19:57.056241
e0499e52-fcf0-4c02-be43-335da91c26c8	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:20:00.686023
61c8c616-2a5a-4de9-97ed-eba7f51496b2	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:27:15.818491
a91acebd-ab04-4a86-a453-02a4effd1666	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:27:19.211918
3344a599-dab8-4f8f-8fd7-8f5fb08552d2	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:36:05.991061
bd5a0dde-a54a-41b5-a252-47849bd59dd4	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:36:10.33612
0ad64d7c-af4a-4e70-97b6-18563b51dfa6	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:51:31.379676
bbe7be95-a8e9-4da7-a284-b021fa6e537e	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:53:31.418977
cbc2c0b8-f2ab-4f3a-a20a-c088c17d7026	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:53:33.828085
39fbbf5c-e317-49a5-9286-04d0b4bc9bf5	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:53:50.274276
f3eac5a6-883f-449c-831f-b45190158243	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 16:53:52.937849
feb400e8-b1d2-4f66-9dd5-6630afc29ae4	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:06:19.53109
10d6763c-78a3-4eaf-b7a4-5938b3cff15d	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:06:22.958257
a12df58a-d850-47e7-b037-eece67a8cac9	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:08:14.010555
a54e80be-0cce-41e4-9b6d-c6696029b36c	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:08:16.129782
047a81db-14f1-4a8a-b887-2c315c577357	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:08:51.294227
819936b1-8166-4921-bd62-bb5a53ebf947	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:08:54.41432
40420b20-0388-4025-b5c4-6c5972d4645f	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:10:51.434973
76093ff1-107d-4d82-bb7d-a2a0ea9e25cb	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-26 17:10:54.89744
67d5f57c-8a38-4627-9b10-949268256da8	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 01:46:12.170675
bde75145-601e-4b16-a751-93cc991cac55	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 06:14:05.408209
ad04fc9f-4c2e-47e1-a776-dd7b474a264b	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 06:37:54.157919
00510f78-1174-4056-967d-6cbc5df7e548	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 06:56:42.675874
b59cbd63-d9da-49aa-97cd-4d1232add934	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:02:36.326844
5def7e16-84a0-4475-9e01-c24a724dbbe5	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:02:41.221285
72c2e079-e52f-47ac-895c-decb0b552c22	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:03:25.790202
2f2f9590-fad5-445e-afb3-ccd5817c1989	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:03:29.690441
906cf901-34ce-48a3-bf9d-f7b335239155	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:04:08.556672
484cda71-5a84-4a87-be6f-12e6ce61f66c	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:04:11.829642
297f6f5d-ee60-42b2-8016-3f40cca81eef	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:12:36.792881
993e3be9-2169-4c92-a9ba-117191975f64	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:12:41.338131
9e650a5d-29df-46a7-b6b7-e23a39332a80	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:13:47.70606
60c2ee11-f1b7-4d62-a52e-4ee2e10ab4e3	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:13:49.584604
2d49f2ba-71d2-4f90-9017-0d87a6eaccf0	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:14:12.004921
bd36effc-0f6d-43b4-8efe-d485199a7f86	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:14:15.065623
012cfd24-b1e0-4c96-b937-db3629480b6f	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 07:30:47.13032
97817f03-3862-4e75-9707-f7979d3a1bbe	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 10:33:42.324991
3ef1418d-30d2-45bb-a021-cff629c2e40e	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 10:36:09.60787
2dfed02e-d2c5-46da-916f-9dd594be247f	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 10:36:14.45621
1edbcf37-9591-4924-ad21-c772b71bd05e	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 10:36:19.229975
382e0007-4c9d-4167-8293-6df68637558a	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 10:36:21.931418
5905e3a0-d871-4a51-86a1-3b44d47beebf	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:15:05.442467
5fb92857-cea5-4da2-86cf-ae954dd7f828	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:15:58.454719
dac40bcb-516c-4a09-920b-5ed47ddafd4d	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:16:03.860934
3e4fd98b-ff43-4c64-93f5-e4d967211170	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:17:02.394481
09d4bc19-2945-49f8-a166-61cebbe18d1a	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:17:04.894324
8d7288e5-3517-43c8-9435-d33fc88869f8	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:17:31.379454
a86ba804-8443-4140-abca-11c5a6273f75	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:17:35.418106
04ce17d6-2efa-4f17-9529-d72d926a7de6	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:18:06.313473
55364353-d766-4859-9f61-b636f4b99787	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:18:09.276314
b98dbad9-6269-46fe-a764-65a4bd662bef	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:18:26.108854
8d57313e-b681-4da0-ac91-8a780363b0dd	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:18:29.564219
eda24eb1-70cd-4359-bb6e-217e4b998216	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:18:51.953659
105ed297-fc1a-4f74-9341-9f46fbcc55ca	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:18:57.250833
9d0a6481-a2b4-49cf-ad39-0fd453e8c9a3	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:29:27.142577
43f1ed8c-94e5-42f9-8ca5-9162c5752bd0	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:29:30.498972
6f9a14f5-45e9-4e38-867e-92688fc2c335	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:33:24.36962
abf5c7bf-2fed-4ecb-be5f-ed25fd1f20ab	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:33:27.674988
e8b966b1-47e4-494e-93f2-2379981d72b1	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:33:39.645627
1a7c38d6-6497-4878-be81-564592c538e4	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:33:42.9206
c013a66c-2a8c-447f-9629-71d7d2a52d41	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:33:49.029996
e677f6ab-88fb-41d4-8bc9-f96165df02d8	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:33:52.897093
04113d8a-a9ee-46b7-ba2b-72e5369fd66b	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:39:43.574723
4273f317-d84b-4816-b504-a63170da920c	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:39:47.319066
8de3a569-a1d5-45bb-a722-23f9ce4f2c3a	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:39:51.001866
964aa61e-6c49-4a35-84a9-71e52d65cbad	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:39:53.4782
df8bef7e-950d-479b-a8d0-41596099f89c	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:39:57.662167
51e722f4-08dc-40d4-962d-4338e82ec13a	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:40:00.759116
372cd84b-4869-4645-ac10-b7388bb48a8e	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:41:32.64908
deebac4c-4f81-4deb-b035-7b374a198811	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:41:36.076835
891b06c7-c53f-4f5d-976d-1eec72f4347e	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:41:40.724408
b4dc5c9a-d9c6-47db-9ed0-209d2e4a4e14	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:41:43.55291
a365915b-8564-4a55-a22d-8517f56b1186	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:44:21.010802
fc0fe9c9-3a10-4b80-84fb-3fa5ca51874d	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:44:24.92304
5b15e986-2bae-4e9d-9cba-64654ce913ae	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:44:27.771681
0ed2d13f-3aa5-48b2-b059-c9c4abeedf81	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-27 15:44:30.434388
67de52b3-b41d-4905-87e5-d4a64ce8ee9f	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 02:34:38.774855
c8b1a5c9-b6e3-4345-867d-8f57a15b6616	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 02:37:19.061835
8c088f19-8df3-41df-bbc4-7933bdd54042	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 02:37:22.832312
d94f5c10-556f-4a43-85bb-465a39236f3d	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 03:06:07.249932
397edc6c-ed76-4be2-9bda-1a68b61d5767	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 06:31:20.296507
7d15ff66-a8e0-4210-bf77-ac6e88f55ed5	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 06:35:56.273217
46d57295-cee1-432e-83a7-74f50c393ce1	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 06:36:01.054125
c8efed69-e49e-4b73-b440-59b9eec877ac	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 06:38:11.071722
0222e7b1-67bb-483b-9994-23f2407e2339	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 06:38:14.250851
52db46bc-69fb-4c18-997e-a830423afaf7	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:12:39.888694
92577ab9-3c49-4e2e-bec9-3628280fb53d	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:14:16.862375
7b6da87e-7c5d-45d6-864b-779bb39a89ef	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:14:21.240344
7d3b93ee-0f57-4eda-8b3f-777617e5b462	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:15:55.986653
dc528abe-3302-4390-b14a-7fe5e444bb65	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:15:59.707716
a34e9ecb-8068-4145-b342-65a2349c58c4	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:18:11.081134
147ca5bc-ca49-447c-92f6-b307fe30a1e6	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:18:13.393578
033ad114-f05f-4b94-bfb3-9b406a77e01b	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:18:15.589401
06188819-27b2-41ba-9d10-863a6a777262	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:18:17.664652
ab571a1b-3e90-43eb-8900-316b8c9125ef	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:19:15.668523
a45596d2-dc1a-43d4-afaf-57fc829730b1	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:29:38.21927
279e8c41-6f8f-4290-8391-a1ea7adace66	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:19:19.467073
8dee68ca-96ba-4e5c-8320-6151fd84507a	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:29:39.736175
6327680a-b210-45b3-a588-1f976128f085	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:30:05.267388
ffe07ada-4101-4d52-83c4-5fe721691b65	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:30:08.511127
3d0ac537-a1b3-49d9-8edc-0c2e9a46c7f9	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:48:02.634147
280701f8-b2ad-49f7-bf51-eac00f0652d0	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:48:14.501134
454344e0-e73c-4561-b212-384b778f5ff7	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:48:16.660488
0d02ed9f-71de-4c23-8296-7702cdc01765	04508159-804f-42a9-bbcd-ddc583fcce85	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-28 07:48:31.357804
e6260371-584d-452b-afe3-db7fd89c90c4	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-29 07:44:39.886851
e8609129-c88d-4409-9553-63b9ec7fbd3e	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-29 07:53:13.16059
c1f23cd2-20cf-4b1d-8784-5a7305dd84ab	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-08-29 07:53:15.825175
59aef731-943d-4335-91bc-8e470f27b41e	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36	\N	2026-09-01 01:19:48.052391
df68ed2d-7a47-479b-b7c4-7b89094f320d	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36	\N	2026-09-14 01:38:27.663626
41ce9a21-5ce7-4dde-b595-ea852ca0cfa6	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36	\N	2026-09-14 02:05:06.884511
ca171d26-56ed-48a4-8d05-ddce99ad81d7	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36	\N	2026-09-14 12:26:39.251597
f1b5a783-5528-4bd2-8c4c-58aca81291b6	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36	\N	2026-09-14 12:50:29.054197
643043a7-3c8c-4882-b025-a4d5fc010fbe	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 08:11:09.502592
49533411-e9ae-4629-ba0e-e4973906997c	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 08:23:32.50196
9ddc38a3-93bc-4f5a-aabb-f2ff3ccdebc9	\N	LOGIN_FAILED	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	{"username":"suster","reason":"User invalid or inactive"}	2026-09-26 08:23:36.434144
635ccc97-8687-4680-9519-e3d2e8bd77de	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 08:23:41.051953
175b32af-b136-420a-847c-b4f5ffa11c31	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 17:25:58.394425
fc07c514-4fed-42eb-9626-5668d872fcb4	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 17:26:22.643562
748f05bd-d013-44ba-88a3-a097390fe1a8	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 17:26:27.399547
3b4fe9a5-2367-4933-8efb-63900db8e798	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 17:35:11.856461
96d44313-79b7-4367-9a25-ccc8cbf1c6dd	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 17:35:16.639037
c3cbcb60-d820-4a11-b168-f9bb8cb17df7	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 17:35:59.260773
74e14613-2c7b-4bed-b11d-2bb9c9f81e5a	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_FAILED	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	{"username":"rw","reason":"Invalid password"}	2026-09-26 17:36:03.049335
24412fdf-17d7-4706-aa29-a4bd1bd4e946	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-26 17:36:04.862989
0cd33f8a-6f6f-452b-bbc0-1a6fca7e5e03	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-27 02:37:55.84065
d07400d4-ed75-40eb-aea0-1931a603b19f	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-27 12:12:01.295605
8f70db66-d33a-4c2f-86df-c8dcde5165f6	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-27 12:20:24.813152
24ce77fb-2f4d-4508-a16e-af1ce527b803	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-27 12:20:33.250604
cb79bcd8-fd73-4eb3-b72a-7ff2bd690122	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-28 08:52:20.542453
ec0bae5b-2276-4df3-aadd-33389207e010	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-28 08:53:33.832362
9078e37c-4354-4686-8bcd-2456a1f8e988	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-28 08:53:37.820397
8712af6b-e2c4-4505-b290-f85ec534585f	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-28 08:56:32.472085
1be8f8b3-ea3d-42d6-9290-bd117b29ed48	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-28 08:56:36.151952
4880049c-69e4-4bef-9693-99c8a259504f	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-28 08:56:42.704193
14cc6cae-3361-41e6-a8a7-4668fbe441fc	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36	\N	2026-09-28 08:56:46.884005
24be02ca-a017-4607-9b13-6821056397cf	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:48:05.811601
cabbae7a-e31e-4de0-a0f6-52cce590089c	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:48:14.991282
dfbe29ae-79c5-449b-9cac-b6c7c7f5eb5f	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:48:19.97244
405d37bd-ad86-4006-b644-821b7dad2144	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:50:11.104949
5f0cf932-e3dd-401d-957d-0a40f5b3fad1	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:50:57.865289
3c073861-9bb8-4723-a9d9-1ae087eca50e	04508159-804f-42a9-bbcd-ddc583fcce85	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:51:21.66709
56b2feda-2674-4238-b29e-face04b3c419	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:50:17.597376
a23bc31b-b4bc-4062-b110-3d7982ec22ac	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:51:05.903287
eea816b8-d50f-4261-91d0-bb0396822cbf	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-13 19:51:18.560279
5fe23d9a-3302-4377-8c6d-28d366fbb9ce	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:11:30.152148
2bb96b05-f0a5-468e-9195-850d7acea7e6	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:20:29.86368
02904184-426c-4c6d-90e0-5577988f29c2	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:20:34.338854
b2a486db-1e2b-40f4-bdde-000dcfb1f221	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:22:22.12231
6998ce08-a99b-4c61-b652-cf43df25a8f6	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:22:27.474591
aad87749-2e85-47a5-aa5e-4549be01cc63	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:26:18.602168
c67a8eba-50db-4d84-8ca2-b0f0612a6bda	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:26:21.883179
d592401e-c8aa-4cc6-b696-697fd1196377	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:26:42.889942
5012db8a-1206-4f95-9ce3-2f776a810688	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:26:50.654962
934c1499-9547-4bdc-a944-4ddd593a5a2c	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:28:00.884089
93a61b7d-44e1-4717-83ab-409ebc43a55d	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:28:04.078273
ffc3f7a1-6808-4405-bcf4-9f81475081e1	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:29:04.547688
ea437ea0-7e6c-4f71-86a7-61d81742f682	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:29:08.674191
2285e8d8-8689-4c08-9ec9-ed3ad2f8bdeb	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:31:06.304644
77ae3acc-ecbe-4a2b-8a53-75f5d58a5d33	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:31:08.012636
9ce3dd6a-3d8d-4069-9756-760c9a820278	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:31:15.567352
2704d602-54cc-4287-92de-62b0eb793cb3	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 03:31:18.666687
65dede0c-352c-42c5-9943-998fa1e703cd	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36	\N	2026-11-14 04:55:44.434129
4c604335-68b5-49bf-a710-c79c4149b5ae	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:34:21.484723
b9b715d9-3d98-46da-81db-bfd4794f9be4	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:34:28.186672
5cbfe09d-4590-40e8-a71c-4d4405b313ef	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:34:32.000234
6d5640ac-ffe8-4ddc-9cda-d5753d6ec259	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:38:54.508042
ac89abe4-e72f-4e66-8335-2d8012933a0a	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:38:58.75555
09f1fa5e-6693-4e02-82c5-3c8731d65c2e	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:53:04.726038
76b04399-e65c-469b-8f6b-876361703f8a	\N	LOGIN_FAILED	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	{"username":"rephrain","reason":"User invalid or inactive"}	2026-11-27 12:53:13.490018
ada6a5aa-dddf-4636-8f2a-b6c317def09f	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:53:18.166269
441695cd-b043-4248-8d97-db2e058bebf3	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:53:30.162753
9daa8d24-cd31-4694-a3f1-43f8c6852488	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:53:34.268052
b55a322d-d6b1-48a9-b399-9ac0aa30183b	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:55:05.797707
c8059c0b-2158-4335-b109-665c6e978605	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 12:55:11.322706
ab0d0c89-8cef-40ac-a917-8f07883fe651	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-27 13:23:29.503845
14394a58-920e-4e47-bd79-43e6d4eac60d	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-28 06:31:50.952148
14d3ce3b-a705-491e-ab4f-59611a176bdb	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-28 07:10:52.920767
ac6798b6-2108-4b4f-8f16-ff838e0cbfdb	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-29 05:57:20.405608
cbb9834e-c15d-4e10-b0ac-1cfe3b8b99d6	\N	LOGIN_FAILED	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	{"username":"rephrain","reason":"User invalid or inactive"}	2026-11-29 17:49:55.877764
e1436b72-84b3-48d9-a8b4-f4dd43aa32d2	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-29 17:49:58.893241
bffa4a75-6ad6-4a99-b608-bc45c60800cd	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-29 17:50:34.492869
3c58b809-6537-40bd-a3f3-412d919776bc	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-11-29 17:50:37.857598
beaec768-2c4c-4a67-b8f3-aaf2b31cf04b	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-01 14:02:31.32068
d090d795-39bc-43b4-bb03-1fe82fa0033c	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-01 14:38:21.979086
4670a9ef-b7b5-4b5b-8aaa-95499a00b707	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-01 14:54:40.061889
62a0304c-79f5-40c0-ba11-9e5a80dcc597	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-01 14:54:46.514709
7a084485-ca68-4e28-907c-c94c1dedf597	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-01 14:54:49.944133
8d8b422c-fcd2-4a8a-8ecc-47a191dd891c	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-01 14:55:01.228381
a2068876-0be2-4116-a45c-110d775a7a72	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-01 14:55:04.499594
d0ff2a4d-13bf-4661-b546-b78aea24ea16	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-05 09:31:39.294074
9469bc48-140b-48d1-bbb4-fff0cb061ea5	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-05 12:26:29.103961
c03fec98-affd-4eb3-9c62-e12ca6eafe38	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-05 12:43:41.04994
f21b71f6-549c-4760-89df-fdb4d54e079b	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-05 13:01:11.340124
94515270-60b1-4711-a2bf-8d6d0207f8ab	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_FAILED	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	{"username":"kasir","reason":"Invalid password"}	2026-12-05 16:14:43.764012
c8d6046a-3470-4389-aaad-6376f58c698a	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-05 16:14:44.963508
a7d33b0e-f1b2-4348-a1bb-facaed05384a	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-05 17:39:55.003243
1e89ea67-6f88-48aa-a25e-725b28721590	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-06 07:10:47.949082
f0b440bc-96d5-4f22-8b5c-270f5f20c0fa	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:01:57.525759
c400ba10-3e31-4f13-a7d2-dbfd8bbfad88	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:02:21.392833
9b582302-6980-4306-9d0f-94e41fb517e8	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:02:29.052731
9dd0de4e-fb4a-409f-b96c-db2845b91833	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:20:36.463587
3011b096-dbb4-4239-928c-4c3735394571	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:29:41.921307
324b6b32-0cae-4f0f-8000-6dff7c756b65	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:29:47.000983
d133ff14-dc25-45db-ab79-865a18e449c5	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:29:54.159825
388f7929-ad9f-4a5b-b083-1dde3c1551c6	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:29:57.13718
d2fbfbf3-b1d4-4607-a4d9-b16c24298973	8eb592b9-0015-4e40-91bc-7bb8084135e8	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:30:02.549678
a58d57f8-2050-4382-9ecb-adf30c798bb7	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:30:36.608495
563b8e7b-edd3-44c9-8c9d-668dc5521405	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	\N	2026-12-07 12:46:10.391718
127ce3b1-f8dc-418e-9804-b6df6fe257bd	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:12:10.660317
668c6b67-edbc-4070-98d9-401dd855199e	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:27:25.329441
8a8441e5-6ca8-4588-b9a2-79f91c8f21a9	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:28:35.742589
097db639-c1a2-4d4f-9786-d8598c226f23	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:28:40.590042
d60be9d5-8045-4870-8fd3-e7e23f0d8ff5	da28d901-d19d-4196-a6f5-e9f6ef45944f	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:31:00.554195
929b4750-db91-47f8-a64b-4d43767e418f	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:31:04.556265
75418a11-ee07-4721-b47f-e1eb70351455	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:31:24.717092
43b27bbf-ee02-4c73-b87e-521ed89a4501	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:31:29.768224
cf1a862b-0577-4317-b022-7b4ce9c3629f	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:32:19.189791
c12b699b-ca8c-427c-9f0f-2aeb9a4e1791	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:32:23.592656
58a29546-aeb6-4684-bfa7-f8c30dddefa6	27cede71-fdf1-4010-bf63-26df430e765b	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:33:36.162696
9c1644a9-42fd-4c3b-b218-5853a7a82ff4	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 13:33:42.275573
7f0cc49c-4391-43d4-94a8-58e0f9da0edc	7b87ac13-65ba-4f94-bb60-764c166e30b0	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-11 14:06:51.720659
352361da-77fe-4d6e-9b41-57b3a1a8e640	\N	LOGIN_FAILED	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	{"username":"a","reason":"User invalid or inactive"}	2026-12-12 11:49:34.034738
17f560aa-878e-4128-bf12-5500a63fa3c1	7b87ac13-65ba-4f94-bb60-764c166e30b0	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-12 11:49:37.34203
2210ab27-ca94-4124-9e59-162be0da3b08	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-12 12:31:15.082343
21810c84-3d40-497f-84b8-879c974d1293	37dece90-99a5-4105-a41b-e7325da0a29e	LOGOUT	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-12 12:31:50.55444
66adb87d-2e67-4a63-adf9-30d8ed923412	7b87ac13-65ba-4f94-bb60-764c166e30b0	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-12 12:31:52.708022
b7c6fea5-f897-4a03-9814-ff60d00ff40b	27cede71-fdf1-4010-bf63-26df430e765b	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-12 12:51:17.812428
ba7a2e0b-c874-461d-9981-5689b8e794d8	37dece90-99a5-4105-a41b-e7325da0a29e	LOGIN_SUCCESS	127.0.0.1	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	\N	2026-12-12 15:46:04.951553
\.


--
-- Data for Name: chat_conversations; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.chat_conversations (id, participant_a, participant_b, last_message_at, created_at) FROM stdin;
\.


--
-- Data for Name: chat_messages; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.chat_messages (id, conversation_id, sender_id, content, read_at, created_at) FROM stdin;
\.


--
-- Data for Name: doctor_items; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.doctor_items (doctor_id, item_id) FROM stdin;
da28d901-d19d-4196-a6f5-e9f6ef45944f	2437c31f-4eba-4bc2-9a0b-07d7abb57f8b
04508159-804f-42a9-bbcd-ddc583fcce85	2437c31f-4eba-4bc2-9a0b-07d7abb57f8b
7b87ac13-65ba-4f94-bb60-764c166e30b0	2437c31f-4eba-4bc2-9a0b-07d7abb57f8b
\.


--
-- Data for Name: doctor_suster; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.doctor_suster (doctor_id, suster_id, created_at) FROM stdin;
da28d901-d19d-4196-a6f5-e9f6ef45944f	8eb592b9-0015-4e40-91bc-7bb8084135e8	2026-08-27 07:03:18.942509
7b87ac13-65ba-4f94-bb60-764c166e30b0	8eb592b9-0015-4e40-91bc-7bb8084135e8	2026-12-11 13:33:28.559098
\.


--
-- Data for Name: documents; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.documents (id, patient_id, encounter_id, document_type, file_name, file_path, mime_type, file_size, uploaded_by, created_at) FROM stdin;
4725d96a-e85d-4ee2-b1fd-51675cb24910	O000001	\N	patient_profile	patient-profile-O000001.pdf	/app/data/uploads/patients/O000001/patient-profile-O000001.pdf	application/pdf	336	37dece90-99a5-4105-a41b-e7325da0a29e	2026-08-26 16:04:42.368073
4c5a4fc0-5a9e-45c4-9b7c-1761799ecfaf	O000001	\N	patient_profile	patient-profile-O000001.pdf	/app/data/uploads/patients/O000001/patient-profile-O000001.pdf	application/pdf	336	8eb592b9-0015-4e40-91bc-7bb8084135e8	2026-08-27 15:23:19.342
366eec05-dcf3-4f29-b6b6-34e778204497	O000001	\N	patient_profile	patient-profile-O000001.pdf	/app/data/uploads/patients/O000001/patient-profile-O000001.pdf	application/pdf	208139	37dece90-99a5-4105-a41b-e7325da0a29e	2026-09-14 01:38:40.171957
3a64af46-462b-417a-aefb-ec1095fcb5c1	O000001	\N	patient_profile	patient-profile-O000001.pdf	/app/data/uploads/patients/O000001/patient-profile-O000001.pdf	application/pdf	344237	37dece90-99a5-4105-a41b-e7325da0a29e	2026-09-14 02:05:22.400935
d3035407-d9eb-4a99-bb19-f504be9c9ee4	O000001	\N	patient_profile	patient-profile-O000001.pdf	/app/data/uploads/patients/O000001/patient-profile-O000001.pdf	application/pdf	344062	37dece90-99a5-4105-a41b-e7325da0a29e	2026-09-14 12:28:44.060572
c4fc1313-0634-453c-94bc-8584fe02cb70	O000001	\N	patient_profile	patient-profile-O000001.pdf	/app/data/uploads/patients/O000001/patient-profile-O000001.pdf	application/pdf	349959	37dece90-99a5-4105-a41b-e7325da0a29e	2026-09-14 12:50:40.383539
8dc2a6ea-8647-4eaa-8a34-cb593295911f	O000001	202611RW000001	clinical_photo	image (5).png	/app/uploads/8dc2a6ea-8647-4eaa-8a34-cb593295911f.png	image/png	89435	da28d901-d19d-4196-a6f5-e9f6ef45944f	2026-11-14 03:27:09.505256
006079c1-ac39-4882-9bb6-c46b52ecfb80	O000001	\N	patient_profile	patient-profile-O000001.pdf	/app/data/uploads/patients/O000001/patient-profile-O000001.pdf	application/pdf	356280	37dece90-99a5-4105-a41b-e7325da0a29e	2026-12-11 13:24:40.977
\.


--
-- Data for Name: encounter_items; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.encounter_items (id, encounter_id, item_id, quantity, price_at_time, subtotal, created_at) FROM stdin;
33dc776a-0efe-4be5-9fe8-2ae883b02f43	202609RW000001	2437c31f-4eba-4bc2-9a0b-07d7abb57f8b	1	200000	200000	2026-09-27 12:13:26.5766
32c22e0d-f41c-4e1a-8642-07d5f6cc4116	202611RW000001	2437c31f-4eba-4bc2-9a0b-07d7abb57f8b	1	200000	200000	2026-11-14 03:27:16.064241
61fad499-4e3a-4362-b499-4ff4cee0286d	202611RW000002	2437c31f-4eba-4bc2-9a0b-07d7abb57f8b	1	200000	200000	2026-11-27 12:54:22.456002
9fcd0151-fda4-4ad9-8c46-8d02f1135dd0	202612A000002	2437c31f-4eba-4bc2-9a0b-07d7abb57f8b	1	200000	200000	2026-12-12 12:38:44.185524
\.


--
-- Data for Name: encounter_odontograms; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.encounter_odontograms (id, encounter_id, dentition_type, occlusi, torus_palatinus, torus_mandibularis, palatum, diastema, gigi_anomali, created_at) FROM stdin;
be4bfbd2-2c0f-44de-a6d6-16fe9b045eb7	202609RW000001	Adult	Cross Bite	Sedang	Sisi Kiri	Sedang	Ada	Ada	2026-09-27 12:13:26.494002
\.


--
-- Data for Name: encounter_prescriptions; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.encounter_prescriptions (id, encounter_id, terminology_id, dosage_form, dosage, quantity, instruction, created_at) FROM stdin;
3732c95f-0bbc-4e6f-8357-4f0516d1fb50	202609RW000001	65c199ac-84dd-4ef3-abca-c9bf9006f6f7	Krim	1	1	1 drop in the affected orbital socket 4 times a day.	2026-09-27 12:13:26.479582
8df5b3c6-74ca-4a32-9ceb-92670c47e989	202611RW000002	6fb67f65-ea73-46ef-bb01-f43986f87af0	Cairan Obat Dalam	60 mL	1	1 dd 1 cth p.o.	2026-11-27 12:54:22.441992
87d242f2-2351-4fb0-a6ad-bbc407254cde	202611RW000002	ed965363-5e82-4721-8abc-0be604bab703	Cairan Obat Dalam	10 mL	1	1 dd 1 mL p.o.	2026-11-27 12:54:22.446847
3681f7a8-6258-49c1-a7fe-f9a0123157bf	202612A000002	73ba5476-dd9a-4725-9966-73e9e53c81e3	Tablet	2	1	A	2026-12-12 12:38:44.170987
\.


--
-- Data for Name: encounter_referrals; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.encounter_referrals (id, encounter_id, doctor_code, referral_date, note, created_at, satusehat_id) FROM stdin;
86d9623b-3a47-42eb-a766-2668b657ea2b	202608AA000002	RW	2026-08-28	Lanjut kontrol dgn doktor rossy	2026-08-27 07:15:26.751239	\N
fdff85f3-3ac8-43d6-ac95-f28d4b115613	202609RW000001	AA	2026-09-28	Addendum / Progress Update Note	2026-09-27 12:13:26.487698	\N
ff78ed94-41d6-4dfe-bf03-251d13be930f	202611RW000002	AA	2026-11-28	The patient is advised to return for regular follow-up with the pediatric neurologist to monitor neurological status, developmental progress, and response to supportive therapy. Further evaluation and management should be adjusted according to the patient's clinical condition and any associated complications.	2026-11-27 12:54:22.452433	\N
219243c7-e495-4453-a4f4-48e5cb999a5c	202612A000002	RW	2026-12-13	A	2026-12-12 12:38:44.178984	\N
\.


--
-- Data for Name: encounters; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.encounters (id, patient_id, kasir_id, doctor_id, queue_number, form_mode, status, encounter_reason_id, reason_type, subjective, objective, assessment, plan, resep, keterangan, encounter_referral_id, soap_document_id, created_at, updated_at, send_to_satusehat, satusehat_encounter_id, satusehat_status, location_id, satusehat_sent_at, satusehat_chief_complaint_id) FROM stdin;
202608AA000001	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	04508159-804f-42a9-bbcd-ddc583fcce85	1	SOAP	Discontinued	4b3638ad-d57c-4480-895a-cb604a84a9d5	finding	\N	\N	\N	\N	\N	\N	\N	\N	2026-08-26 16:04:42.393699	2026-09-28 08:52:27.044	f	\N	\N	\N	\N	\N
202608RW000002	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	da28d901-d19d-4196-a6f5-e9f6ef45944f	2	SOAP	Discontinued	15e107ce-2de9-492f-8ede-7db897260e1c	finding	\N	\N	\N	\N	\N	\N	\N	\N	2026-08-28 07:29:59.099897	2026-09-28 08:52:27.044	f	\N	\N	\N	\N	\N
202608RW000001	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	da28d901-d19d-4196-a6f5-e9f6ef45944f	2	SOAP	Discontinued	fe1d0bee-2ea3-41c8-b195-ec4bc3691a03	event	\N	\N	\N	\N	\N	\N	\N	\N	2026-08-27 07:14:07.614769	2026-09-28 08:52:27.044	f	\N	\N	\N	\N	\N
202608AA000003	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	04508159-804f-42a9-bbcd-ddc583fcce85	1	SOAP	Discontinued	e31c69a4-52f6-436c-8d7b-8b0aa1f4450c	procedure	\N	\N	\N	\N	\N	\N	\N	\N	2026-08-28 06:36:29.996184	2026-09-28 08:52:27.044	f	\N	\N	\N	\N	\N
202608AA000002	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	04508159-804f-42a9-bbcd-ddc583fcce85	1	SOAP	Discharged	7a769afc-1d5a-426e-9cc9-fa1533f92d89	situation	asdafsfas	affaw	awfwaf	fwafwawfa			\N	\N	2026-08-26 17:08:38.810986	2026-08-27 07:15:26.741	f	\N	\N	\N	\N	\N
202609RW000001	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	da28d901-d19d-4196-a6f5-e9f6ef45944f	1	SOAP_WHO	Discharged	e9994fba-e53c-4328-8592-50a5be74989a	finding	SOX2 anophthalmia syndrome	Gigi 11: Gigi tidak ada/ tidak diketahui (non)\n    • Surface: B (Buccal/Labial), I (I), Restorasi: Crown (Crown), Bahan: Gold Metal (Gold Metal)\n    • Protesa: Clasp (cla), Bahan: Bahan Metal Protesa (Bahan Metal Protesa)\n\nGigi 34: Un-erupted (une)\n    • Surface: M (Mesial), D (Distal), Restorasi: Gigi abutment (abu), Bahan: Porcelain (Porcelain)\n    • Protesa: Partial Denture (prd), Bahan: Bahan Metal Protesa (Bahan Metal Protesa)	-	-	1. Tretinoin 0,05% Krim (10 g, ESTERA 0.5 mg/g) (Krim) - 1, Qty: 1. 1 drop in the affected orbital socket 4 times a day.	Localized examination of the periocular area reveals healthy, pink socket mucosa with no signs of purulent exudate, conjunctival hypertrophy, or surrounding erythema. Structural review shows that the current orbital prosthesis achieves adequate symmetry and maintains proper directional vectoring without displacing or causing upper eyelid ectropion.	\N	\N	2026-09-26 17:26:18.527167	2026-09-27 12:13:26.45	f	\N	\N	\N	\N	\N
202611RW000002	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	da28d901-d19d-4196-a6f5-e9f6ef45944f	1	SOAP	Completed	104d6268-f762-498a-94f5-4b63efbc2e50	finding	- Mother reports that the child has delayed speech and language development compared to children of the same age.\n- The child started walking independently at approximately 2 years old.\n- Patient has difficulty following complex instructions and occasionally struggles with coordination.\n- Mother reports difficulty with social interaction and maintaining attention.\n- No history of seizures reported.\n- Patient requires assistance with certain daily activities, including dressing and bathing.\n- Mother expresses concerns regarding the child's developmental progress and future independence.	- General appearance: Alert, conscious, and cooperative, with limited verbal communication.\n- Neurological examination: Mild hypotonia noted in the lower extremities.\n- Motor development: Delayed gross and fine motor coordination.\n- Speech and language: Expressive language delay with limited vocabulary for age.\n- Cognitive assessment: Difficulty with problem-solving and age-appropriate cognitive tasks.\n- MRI brain: Complete agenesis of the corpus callosum, with characteristic findings including parallel lateral ventricles and colpocephaly.\n- Developmental assessment: Delays in multiple developmental domains.	1. Agenesis of the Corpus Callosum (ACC): Congenital brain malformation characterized by the partial or complete absence of the corpus callosum, potentially affecting interhemispheric communication.\n2. Global developmental delay: Evidenced by delayed motor, cognitive, and language milestones.\n3. Speech and language impairment: Expressive language development below age expectations.\n4. Motor coordination difficulties: Associated with delayed neuromotor development.\n5. Risk of associated neurological and developmental complications: Requires ongoing monitoring.	Diagnostic and monitoring:\n- Continue neurological follow-up to monitor developmental progress.\n- Consider EEG if seizure-like episodes or suspicious neurological symptoms occur.\n- Conduct regular developmental and cognitive assessments.\n- Evaluate for associated congenital abnormalities or genetic conditions when clinically indicated.\nTherapeutic interventions:\n- Refer to speech and language therapy to improve communication skills.\n- Initiate occupational therapy to improve fine motor skills and independence in daily activities.\n- Initiate physical therapy to improve balance, coordination, and gross motor development.\n- Consider behavioral or developmental therapy if social interaction or attention difficulties persist.\nFamily education:\n- Educate parents about ACC, its possible developmental implications, and the variability of outcomes.\n- Encourage structured daily routines and developmental stimulation at home.\n- Provide guidance on recognizing possible seizure symptoms.\nFollow-up:\n- Schedule regular follow-up with a pediatric neurologist and developmental specialist.\n- Monitor developmental milestones and adjust rehabilitation goals according to the patient's progress.	1. Thiamine Hydrochloride 1,4 mg / Riboflavin 1,6 mg / Nicotinamide 15 mg / Cyanocobalamin 2,4 mg / Folic Acid 400 mcg / Ferric Sodium EDTA 15 mg / Manganese Sulfate 0,65 mg/15 mL Sirup (300 mL, SAKATONIK ACTIV MULRIVITAMIN ZAT BESI) (Cairan Obat Dalam) - 60 mL, Qty: 1. 1 dd 1 cth p.o.\n2. Cholecalciferol 400 IU/5 mL Cairan Obat Dalam (NUTRIMAX VITAMIN D3 400 IU) (Cairan Obat Dalam) - 10 mL, Qty: 1. 1 dd 1 mL p.o.	The patient is advised to maintain adequate nutritional intake and receive appropriate nutritional supplementation if deficiencies are identified. Vitamin D3 may be given when clinically indicated to support bone health and calcium metabolism. Regular physiotherapy is recommended to improve gross motor skills, balance, and coordination. Speech therapy is recommended to support language development and communication abilities, while occupational therapy aims to improve fine motor skills and independence in daily activities. Regular follow-up with a pediatric neurologist and developmental specialist is recommended to monitor developmental progress and manage any associated complications.	\N	\N	2026-11-27 12:38:49.030681	2026-11-27 12:55:30.506	f	\N	\N	\N	\N	\N
202609AA000001	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	04508159-804f-42a9-bbcd-ddc583fcce85	1	SOAP	Cancelled	104d6268-f762-498a-94f5-4b63efbc2e50	finding	\N	\N	\N	\N	\N	\N	\N	\N	2026-09-28 08:56:26.564776	2026-11-28 06:42:28.527	f	\N	\N	\N	\N	\N
202611RW000001	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	da28d901-d19d-4196-a6f5-e9f6ef45944f	1	SOAP	Completed	9a3ce649-0247-4479-a2ce-e94421b39ddd	finding							\N	\N	2026-11-14 03:22:16.955679	2026-11-14 03:28:49.295	f	\N	\N	\N	\N	\N
202612RW000001	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	da28d901-d19d-4196-a6f5-e9f6ef45944f	1	SOAP	Cancelled	dee18cce-e0f3-4a3b-aa84-69a5817e0cca	procedure	\N	\N	\N	\N	\N	\N	\N	\N	2026-12-05 17:40:21.183841	2026-12-07 12:21:12.859	t	\N	\N	\N	\N	\N
202612A000001	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	7b87ac13-65ba-4f94-bb60-764c166e30b0	1	SOAP	In Progress	715858dc-df6b-47ee-a34b-6a2fee03ddf7	situation	\N	\N	\N	\N	\N	\N	\N	\N	2026-12-11 13:33:57.816857	2026-12-11 14:06:56.869	t	3778de98-f565-4273-a1c3-2d4363931f05	in-progress	\N	2026-12-11 14:06:56.869	\N
202612A000002	O000001	37dece90-99a5-4105-a41b-e7325da0a29e	7b87ac13-65ba-4f94-bb60-764c166e30b0	1	SOAP	Completed	c82cd2f9-eb48-4f27-8425-dc60a0ac0b9f	situation	A	A	A	A	1. Paracetamol 500 mg Tablet (PARACETAMOL TABLET 500 MG, STRIP) (Tablet) - 2, Qty: 1. A	A	\N	\N	2026-12-12 12:31:43.440498	2026-12-12 15:46:56.567	t	73963d84-2340-4a0e-a397-4c6024f4fafd	in-progress	\N	2026-12-12 12:31:56.657	bb00b74c-f5d3-4726-a586-3204588779b5
\.


--
-- Data for Name: items; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.items (id, kode_item, name, price, item_group, denomination, is_active, created_at, updated_at) FROM stdin;
2437c31f-4eba-4bc2-9a0b-07d7abb57f8b	ORT-ITEM0001	Artificial Tears 0.5% Ophthalmic Solution, 5 mL (Generic)	200000.00	\N	pcs	t	2026-09-26 17:35:55.283568	2026-09-26 17:35:55.283568
\.


--
-- Data for Name: locations; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.locations (id, code, name, created_at, updated_at) FROM stdin;
fb70067e-1eb2-4079-b161-a604b0740d34	RA	Ruang A	2026-12-11 13:31:22.357142	2026-12-11 13:31:22.357142
\.


--
-- Data for Name: notification_reads; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.notification_reads (id, notification_id, user_id, read_at) FROM stdin;
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.notifications (id, title, description, created_by, created_at) FROM stdin;
\.


--
-- Data for Name: odontogram_diagnoses; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.odontogram_diagnoses (id, tooth_id, icd10_id, is_primary, created_at, satusehat_id, diagnosis_role, satusehat_sent_at) FROM stdin;
\.


--
-- Data for Name: odontogram_procedures; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.odontogram_procedures (id, tooth_id, icd9cm_id, created_at) FROM stdin;
\.


--
-- Data for Name: odontogram_restoration_surfaces; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.odontogram_restoration_surfaces (id, restoration_id, surface_id) FROM stdin;
c8db4f1f-7caa-46d5-b070-be789dc14f78	ced2de86-d6e5-489b-99d3-5b6dec8f876a	03af6498-33eb-41bd-9436-cff8ee240d24
270f40d3-ed1a-445a-b13b-8f2e56ef9fad	ced2de86-d6e5-489b-99d3-5b6dec8f876a	146c4b1d-9f77-4f8a-a287-e0e871ec2bd0
640f5c1b-0c2c-48ee-83d7-a899973caba4	62549483-2163-443f-9261-944e46f90fdd	1e43c1cf-de73-4538-8fd1-f7b918c33224
1572035d-241d-453e-8af6-7d28f648ff55	62549483-2163-443f-9261-944e46f90fdd	bb30956f-18bd-4ca3-8d99-73258ddb08dc
\.


--
-- Data for Name: odontogram_restorations; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.odontogram_restorations (id, tooth_id, restorasi, bahan_restorasi, created_at) FROM stdin;
ced2de86-d6e5-489b-99d3-5b6dec8f876a	bacdecdd-7aa8-4519-96db-475d833751b8	Crown	Gold Metal	2026-09-27 12:13:26.516661
62549483-2163-443f-9261-944e46f90fdd	0e277782-99e6-4f18-a190-8781890f6bd2	abu	Porcelain	2026-09-27 12:13:26.55396
\.


--
-- Data for Name: odontogram_surfaces; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.odontogram_surfaces (id, tooth_id, surface, created_at) FROM stdin;
03af6498-33eb-41bd-9436-cff8ee240d24	bacdecdd-7aa8-4519-96db-475d833751b8	B	2026-09-27 12:13:26.52488
146c4b1d-9f77-4f8a-a287-e0e871ec2bd0	bacdecdd-7aa8-4519-96db-475d833751b8	I	2026-09-27 12:13:26.538824
1e43c1cf-de73-4538-8fd1-f7b918c33224	0e277782-99e6-4f18-a190-8781890f6bd2	M	2026-09-27 12:13:26.557421
bb30956f-18bd-4ca3-8d99-73258ddb08dc	0e277782-99e6-4f18-a190-8781890f6bd2	D	2026-09-27 12:13:26.565539
\.


--
-- Data for Name: odontogram_teeth; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.odontogram_teeth (id, odontogram_id, tooth_number, keadaan, protesa, bahan_protesa, created_at) FROM stdin;
bacdecdd-7aa8-4519-96db-475d833751b8	be4bfbd2-2c0f-44de-a6d6-16fe9b045eb7	11	non	cla	Bahan Metal Protesa	2026-09-27 12:13:26.50788
0e277782-99e6-4f18-a190-8781890f6bd2	be4bfbd2-2c0f-44de-a6d6-16fe9b045eb7	34	une	prd	Bahan Metal Protesa	2026-09-27 12:13:26.550667
\.


--
-- Data for Name: patient_allergy; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.patient_allergy (id, patient_id, substance_id, reaction, reaction_display, created_at, category, satusehat_id, recorded_by, satusehat_sent_at) FROM stdin;
924fb058-7615-41a4-becf-cc7bb05e90f2	O000001	db29488d-1fa5-4439-a816-e2a51e061cbc	76067001	Sneezing	2026-12-07 12:46:35.248	environment	b55ca5fe-5d7b-4f43-b180-ee1bbe874160	37dece90-99a5-4105-a41b-e7325da0a29e	2026-12-11 13:33:59.22
9a9e7fef-df1a-481d-b404-993b294e7544	O000001	ae04791c-9684-475a-85d7-b8719bedc793	418363000	Itching of skin	2026-12-07 12:46:35.253	food	c9ad3c4e-ddb1-4e44-b4c7-e9831d0f7f07	37dece90-99a5-4105-a41b-e7325da0a29e	2026-12-11 13:33:59.936
a6ad8830-a3fe-4af7-8714-8abadfe15cb1	O000001	130ecf04-eb30-4688-b123-3c83f9df830b	1985008	Vomitus	2026-12-07 12:46:35.257	medication	ffa555d8-406a-430d-8b0c-f0d74438be0c	37dece90-99a5-4105-a41b-e7325da0a29e	2026-12-11 13:34:00.548
6571c8dd-e79c-4f3f-b7ea-e1af49dcf8d0	O000001	e1ee4543-87d8-4bee-a20a-0bf369ec2f0a	24079001	Atopic dermatitis	2026-12-11 13:15:33.842	biologic	c023bdac-c8c5-4ed6-ae13-61bdb4c600a7	37dece90-99a5-4105-a41b-e7325da0a29e	2026-12-11 13:34:01.266
2ccf4d7d-6076-4c5b-b2fc-2b103873fe51	O000001	fec318db-e98f-458a-86fb-9eda9e6ffe66	4386001	Bronchospasm	2026-12-11 13:24:37.213315	food	2e2a2990-cefe-43bb-82d8-25a6f4f318fc	37dece90-99a5-4105-a41b-e7325da0a29e	2026-12-11 13:34:01.983
\.


--
-- Data for Name: patient_disease_history; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.patient_disease_history (id, patient_id, terminology_id, type, description, created_at, encounter_id, satusehat_id, satusehat_sent_at) FROM stdin;
bd252d14-6716-4f3f-bc64-8950832f03e3	O000001	bc7f15ea-c6df-482c-9796-beb33874d5ad	family	\N	2026-12-11 13:24:37.182271	\N	\N	\N
c5a554a6-dd12-4e01-846e-707ca0bd82be	O000001	7f547bba-0a2f-47d3-bc24-01449ae0e361	personal	\N	2026-12-11 13:24:37.177215	202612A000002	f9e19823-2dc1-4bbf-a33d-350b1eefb029	2026-12-12 12:31:45.451
1f1fc61f-2315-4d25-ab15-31feb6e46759	O000001	64df97f8-0a83-4268-a48e-93be4bc689b8	personal	\N	2026-12-11 13:24:37.186888	202612A000002	44ee06fa-afcd-40d9-bcd7-22468df4f5f8	2026-12-12 12:31:46.067
\.


--
-- Data for Name: patient_medication; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.patient_medication (id, patient_id, terminology_id, dosage_form, dosage, note, created_at) FROM stdin;
c8e50b77-540a-4b10-a982-def313cad21a	O000001	287a33fd-f4a4-44c4-b618-fa7bb66dfcd9	Tablet	2 tablet	Sebelum tidur	2026-12-11 13:24:37.223877
\.


--
-- Data for Name: patients; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.patients (id, nik, nama_lengkap, birth_date, birthplace, gender, nomor_kk, address, province, city, district, village, rt, rw, handphone, email, marital_status, citizenship, blood_type, rhesus, pregnancy_status, tekanan_darah, profile_document_id, kasir_id, created_at, updated_at, ihs_number, ihs_lookup_status, ihs_checked_at) FROM stdin;
O000001	3273111007010001	Rephrain Archaimeric	2001-07-10	Kota Bandung, Jawa Barat, Indonesia	male		Jl. Pondok Jaya III No.19B, RT.3/RW.6, Pela Mampang, Kec. Mampang Prpt., Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12720	DKI Jakarta	Kota Administrasi Jakarta Selatan	Mampang Prapatan	Pela Mampang	001	002	+62 818639992	rephrain1@gmail.com	S	WNI	B	+	f	120/80	006079c1-ac39-4882-9bb6-c46b52ecfb80	37dece90-99a5-4105-a41b-e7325da0a29e	2026-08-26 16:04:42.331723	2026-12-11 13:24:37.159	P20395132362	\N	\N
\.


--
-- Data for Name: payments; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.payments (id, encounter_id, payment_mode, discount_percent, discount_amount, total_sales, net_sales, total_paid, payment_type, card_number, reference_number, note, proof_document_id, doctor_id, cashier_id, paid_at, created_at) FROM stdin;
99264bda-2d6a-4296-b4ac-27e9e29234e3	202611RW000001	NORMAL	0.00	0	200000	200000	200000	TUNAI	\N	\N		\N	da28d901-d19d-4196-a6f5-e9f6ef45944f	37dece90-99a5-4105-a41b-e7325da0a29e	2026-11-14 03:28:49.267	2026-11-14 03:28:49.268107
97d3f5cd-c75d-465d-8a60-af7fb189c395	202611RW000002	NORMAL	0.00	0	200000	200000	200000	QRIS	\N	\N		\N	da28d901-d19d-4196-a6f5-e9f6ef45944f	37dece90-99a5-4105-a41b-e7325da0a29e	2026-11-27 12:55:30.501	2026-11-27 12:55:30.50153
7f87fc6c-c72a-4323-99f4-ddb43f874e31	202612A000002	NORMAL	29.00	58000	200000	142000	142000	ASURANSI	\N	\N		\N	7b87ac13-65ba-4f94-bb60-764c166e30b0	37dece90-99a5-4105-a41b-e7325da0a29e	2026-12-12 15:46:56.549	2026-12-12 15:46:56.549773
\.


--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.refresh_tokens (id, user_id, family_id, token_hash, expires_at, revoked_at, replaced_at, replaced_by_id, user_agent, ip_address, created_at) FROM stdin;
27cc5dfa-7e80-4640-9472-2008372c774a	27cede71-fdf1-4010-bf63-26df430e765b	a6e5824f-83d0-49db-8237-95a7779e9e33	1480f91c4e9a1e1b107d16a47cd2bd24e5b3a1423e96776627e0f237bc27c2f6	2026-12-08 14:54:49.938	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-01 14:54:49.939152
505b24e3-1981-450b-aac8-36625efa7407	37dece90-99a5-4105-a41b-e7325da0a29e	c6f0cdfd-bf05-447b-b3e1-185fcbcec31a	87efd55267124c256b1f7a0f8e283429c6fa0ee9bd99698c35ae796e24324855	2026-12-12 13:01:11.33	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-05 13:01:11.332341
b1493318-f8f5-4c25-a9a7-fa2dfa84c0df	37dece90-99a5-4105-a41b-e7325da0a29e	c7779f4f-943b-4155-8367-0fd6fb894c31	2d23045a149c5d7dccb40d040d713f2e86b6670b565b8068b387512e25dbc47c	2026-12-14 12:01:57.516	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-07 12:01:57.518247
40b549c7-fbd8-4bcb-9cfa-ae0ff792c3ca	8eb592b9-0015-4e40-91bc-7bb8084135e8	2eda9f5d-433f-40f8-9193-26a40a0303e7	3683191efcbfb41920f8723e39a89be2ace27873e9210d04f43463e8925c5393	2026-12-14 12:29:57.132	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-07 12:29:57.133411
24eab330-4123-497b-bf9b-138b6f86c472	37dece90-99a5-4105-a41b-e7325da0a29e	993228f0-cf38-467d-95b4-5a92b2d617db	09e1ead830459f90c4fdf0072f9fdb2aa47975e7627204ede59261f065cdf942	2026-12-14 12:30:36.602	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-07 12:30:36.603729
03d1f0cc-0d47-4fb8-abf8-b11f9079c895	27cede71-fdf1-4010-bf63-26df430e765b	8471d112-8680-4550-b816-69633e8bcc00	9bcf5e768d36c66048583cde6bffb20b147de8e0890992ae51f7e50d1c6627de	2026-12-18 13:31:04.55	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 13:31:04.550832
5ac998b1-c6ff-423b-8ba7-197b1acbdf47	27cede71-fdf1-4010-bf63-26df430e765b	b3a5670c-c9a9-432c-9a0c-c791565c7c0d	b81baecbcaccd75085efd913c6b54844f96a69299f71f65e41e1a32a935416f8	2026-12-19 12:51:17.805	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-12 12:51:17.806265
bd8c66d0-5409-4c28-a13c-93e110105d82	da28d901-d19d-4196-a6f5-e9f6ef45944f	62be313f-82f2-437b-876c-a933d03b7d95	e2a627cf5366436f787bd09d9606099adabf3eeeaa1f31c2d949639d55cd9d26	2026-12-08 14:02:31.308	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-01 14:02:31.309438
59f063e3-5f4d-4aa0-8e89-48074acaeeaf	8eb592b9-0015-4e40-91bc-7bb8084135e8	7566b4b8-9cf5-4db3-948d-68e91647f1c8	46badab1e3db078e757f7a9b1ea871e88fd7f5e633aa4e523fc690e23cc9968d	2026-12-08 14:55:04.493	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-01 14:55:04.49349
27972d47-b21a-4b97-9160-ebf8aff81dfd	37dece90-99a5-4105-a41b-e7325da0a29e	e8a2bc4d-0d55-40d8-aa34-9386e58aca0f	f8505874b65b3cbbf0634f0cfa2951f7d93dd43dda237dfff573d468d8aceb14	2026-12-12 09:31:39.281	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-05 09:31:39.282647
2b663f84-6e67-4a6d-a492-0315eeb19c5e	37dece90-99a5-4105-a41b-e7325da0a29e	72b01843-e295-485e-8d30-44573456250f	ba129ff4363e2667616d5a1d803147eca973ca26af709f62436f1c2db7dddad1	2026-12-12 16:14:44.953	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-05 16:14:44.956331
443e1be0-3aff-4938-9a40-98e9bfb12390	27cede71-fdf1-4010-bf63-26df430e765b	9f7f9533-08a3-477d-9d34-bf1dc85ebb3b	c3a33b27f867f950fab1c3c27cdfa761dee8c63403c52c3b152b5ae55a0a3d61	2026-12-14 12:02:29.046	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-07 12:02:29.047635
709192f2-6007-4483-9536-e947c79e4b51	37dece90-99a5-4105-a41b-e7325da0a29e	3156bac5-9bd8-4879-9b0c-8c21bbbdb969	277952b4228ead2b75a5967b928e6aa9ae1300e34c87a7472deb688de2f8992f	2026-12-18 13:12:10.648	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 13:12:10.650129
cd6a990e-dc8d-4217-bcc1-a935c649bbb2	37dece90-99a5-4105-a41b-e7325da0a29e	78d29508-91a7-4693-ba53-f12f4c37810c	0e0d9f342ce835566407f3b26388ab1d50bd45981cb7318a37c693d5f0f19d47	2026-12-18 13:31:29.763	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 13:31:29.763967
0174a94d-3a2d-486b-a697-e9be9b1c1de6	7b87ac13-65ba-4f94-bb60-764c166e30b0	b1766dc6-7954-4a18-9411-06fbcbd63b80	282da18600da5a1c999a8fceb1afc5b29c6c4a4e5b42d1416c82049730ccbae7	2026-12-19 11:49:37.331	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-12 11:49:37.332865
554f0e1a-4234-4dd2-87fc-cc9dbc5fc4cf	37dece90-99a5-4105-a41b-e7325da0a29e	455c03fa-1196-40b2-a682-672a34aaf090	48c756f326b2850380972bf9d304629e48d4b37d159bbca61430609db9787885	2026-12-19 15:46:04.923	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-12 15:46:04.926174
be2f6d85-1b0c-408d-9f19-79b0658a7798	27cede71-fdf1-4010-bf63-26df430e765b	914ca07f-5269-41e2-84ae-000b8b593837	5632118ef68d346f10e38c86b283bb20b1e69e535d419e8ed131b6b9657ee4d9	2026-12-06 17:49:58.884	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-11-29 17:49:58.886176
ce8a1c38-7a75-4fd9-bc54-29a5ca14319d	da28d901-d19d-4196-a6f5-e9f6ef45944f	56207d00-5bf7-402a-9cda-a2e2ceae2800	fff9ad4c48341e4ddda551ac9cd81d5ffc86694b49971d7bf1603017d391b169	2026-12-08 14:38:21.971	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-01 14:38:21.972445
966ff948-87f3-4404-bad3-4e98bacd64b0	37dece90-99a5-4105-a41b-e7325da0a29e	0f3528e5-065a-441c-98f5-e979a4774596	c451d6aa9bcc3a33fa2e82095eff9351933e7128df0331891701e292e38899c3	2026-12-12 12:26:29.056	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-05 12:26:29.062213
9935c748-d7ea-4de7-a49c-230c2eb18a93	37dece90-99a5-4105-a41b-e7325da0a29e	c7e203a9-fa7e-4b62-801b-6ddcea231549	663d5f24e45d11ac10b05b43ef7ba871613ade4a105d93cbf7420d1b5dc7d257	2026-12-12 17:39:54.981	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-05 17:39:54.984571
22f57533-69eb-4668-b8d2-2574a12436cb	27cede71-fdf1-4010-bf63-26df430e765b	db104b62-f476-40a8-bd02-922ec2bbf413	e7541d6b89a3419da362f2e63d497ce7e17f28d832c72ab581e31a171659e031	2026-12-14 12:20:36.454	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-07 12:20:36.455205
a8075346-ab51-46bb-b483-b55f9fa8812f	37dece90-99a5-4105-a41b-e7325da0a29e	99c5297a-0727-4ec9-a6fe-377e7e6bdf4a	b7a0913dade427d109009d6860f7ef2294e554aef47c5d40abbd82254a970454	2026-12-18 13:27:25.321	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 13:27:25.322218
21889c38-4fdf-4ec2-a230-e92d76dabbc0	37dece90-99a5-4105-a41b-e7325da0a29e	067dfdb4-f32e-46a5-aa9e-e4998088fe7f	cbe14b35d6c586dcbdd45709c795fa262f11ccdd39a081acf839fd60a779553b	2026-12-19 12:31:15.067	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-12 12:31:15.069068
0e6e8e6a-22c6-4ee1-b658-323907598652	da28d901-d19d-4196-a6f5-e9f6ef45944f	4da43414-e2eb-4a03-a6b1-a71534c9c567	60a46c2d329208ee9ef2c3b078848c24a0fcbbb5fe9cfa2a32ed73bf9cbbdb97	2026-12-06 17:50:37.85	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-11-29 17:50:37.851694
3614dcb7-5713-4948-9ea1-dcb53b2861f9	8eb592b9-0015-4e40-91bc-7bb8084135e8	f561a13d-02f0-4ac7-8138-0a25f2676a49	2b46a241a36cc2721933541542d8ddcb85825890b4cdd8cb2a216d6aa191fcf1	2026-12-08 14:54:40.053	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-01 14:54:40.055094
b822e3af-6288-4e15-9af9-d600886b2c03	37dece90-99a5-4105-a41b-e7325da0a29e	a1cae332-96cf-44c7-bf1e-5a1cce133ea4	e8790f468ff7df0dd97436ddd76d61b128188cf885312286b4f490ccecd5384d	2026-12-12 12:43:41.039	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-05 12:43:41.040333
5ba23f47-3ddb-4fe7-b3ae-72a1130db967	37dece90-99a5-4105-a41b-e7325da0a29e	008bd4a8-185d-491d-8a98-1c10927bca6d	dfcbbb25053d9d309596bdb962508e378f6e279f5613498a58078490208b4052	2026-12-13 07:10:47.922	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-06 07:10:47.924506
6eedb2ff-0f3c-462f-9211-efab4f048e8d	da28d901-d19d-4196-a6f5-e9f6ef45944f	4155f340-9eda-43a6-854d-2dfaa091af0d	85837a6a0ac52f2612bcf38df1d27fed9c35153b17cefe6f5810dc280f60898e	2026-12-14 12:29:46.994	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-07 12:29:46.995695
f381937b-5cc2-4bb9-8bad-46c30c36bf26	37dece90-99a5-4105-a41b-e7325da0a29e	4ee65781-dd30-469e-9fb9-de9dc804d0de	116d186dc82504534b5b72b6a6e341893b41fb40dd3a12a6c01544cef87e30ee	2026-12-14 12:46:10.385	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36	127.0.0.1	2026-12-07 12:46:10.386359
5e4280be-0749-4e70-8607-d326f586f7c2	da28d901-d19d-4196-a6f5-e9f6ef45944f	64f84ad4-08cf-4dd2-ba69-636d7e038550	49d2744b7e64687e4874222020ef309357f5005e920f110c72395326eb8d03ba	2026-12-18 13:28:40.583	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 13:28:40.584369
81f1e13f-e36b-447a-b357-fe6cb183396c	27cede71-fdf1-4010-bf63-26df430e765b	f600e807-1717-4db1-aed3-2b7d4c255fff	3a6801bb9e3e7a09f78f1b550f463e86d422931cf4dff7778fd4ca67a04f2810	2026-12-18 13:32:23.587	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 13:32:23.587773
b10bf0ff-2306-43aa-8a57-54dc973f5b4e	37dece90-99a5-4105-a41b-e7325da0a29e	ec2714a8-3ce7-4461-807b-7610d204ed2e	31fd3efe8963ae784f530ae0a3056b420ab1e64b0e24f6659e020317d3b1c677	2026-12-18 13:33:42.27	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 13:33:42.270746
38adf964-3acb-4aac-a51a-8ff7f9a02e90	7b87ac13-65ba-4f94-bb60-764c166e30b0	59053918-c562-4b38-9608-3edbf5f19fe4	c5ddecbf009d067a5cc51eafcece44187cef496ea86dc511c4e34438df59fb8b	2026-12-18 14:06:51.714	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-11 14:06:51.714806
f232e67b-c52a-4af4-a4cc-002a08691885	7b87ac13-65ba-4f94-bb60-764c166e30b0	5d799f5d-bb1e-45a6-9fe5-03f8c48bf4cf	70fb53c085e9d1024ab0988aae74038a54d5102dbe6419181ac2888816eb0f09	2026-12-19 12:31:52.696	\N	\N	\N	Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36	127.0.0.1	2026-12-12 12:31:52.697013
\.


--
-- Data for Name: shifts; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.shifts (id, user_id, day_of_week, start_time, end_time, created_at) FROM stdin;
684e1f87-1920-4e1e-be8d-59255d0b9fb4	04508159-804f-42a9-bbcd-ddc583fcce85	4	14:00:00	14:30:00	2026-08-27 07:12:19.15156
7408e5f4-7773-4b3c-9c99-a3c4dc7089bc	da28d901-d19d-4196-a6f5-e9f6ef45944f	4	15:00:00	16:00:00	2026-08-27 07:12:33.809273
\.


--
-- Data for Name: status_history; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.status_history (id, encounter_id, status, start_at, end_at, created_at) FROM stdin;
89893e04-871b-43d4-8f07-8fecbace5712	202608AA000001	Arrived	2026-08-26 16:04:42.397	2026-08-26 16:06:17.149	2026-08-26 16:04:42.398061
f0817d32-0678-492c-b626-fdb0e671f58f	202608AA000002	Arrived	2026-08-26 17:08:38.815	2026-08-26 17:08:56.934	2026-08-26 17:08:38.816206
41a14b50-3c10-43da-9fd1-c0d1dd262860	202608AA000002	In Progress	2026-08-26 17:08:56.939	2026-08-26 17:09:00.803	2026-08-26 17:08:56.93994
2b07ebe2-6b1d-41cf-96b5-14af5bc7d120	202608AA000002	Finished	2026-08-27 07:15:26.737	\N	2026-08-27 07:15:26.737478
701d2842-68bd-4150-851f-175f862f392a	202608RW000001	Arrived	2026-08-27 07:14:07.618	2026-08-27 15:15:42.912	2026-08-27 07:14:07.619021
e6097e3f-355b-4075-89f9-02ee1beaca4c	202608AA000003	Arrived	2026-08-28 06:36:30	2026-08-29 07:56:11.097	2026-08-28 06:36:30.001097
89d13188-d282-4ad8-a067-42fd26439bfe	202609RW000001	Arrived	2026-09-26 17:26:18.533	2026-09-26 17:26:34.794	2026-09-26 17:26:18.533764
90bac8b4-24e7-45c6-a712-959ac3c8ee61	202609RW000001	In Progress	2026-09-26 17:26:34.803	2026-09-26 17:31:59.048	2026-09-26 17:26:34.803487
15325257-48e7-40ac-b007-95037ca1a537	202609RW000001	Finished	2026-09-26 17:31:59.056	2026-09-26 17:33:11.574	2026-09-26 17:31:59.057294
3e9cebba-bab0-4a7c-a6e7-6a99f197d5d9	202609RW000001	Finished	2026-09-26 17:33:11.579	2026-09-26 17:36:23.547	2026-09-26 17:33:11.580159
0487f247-9dab-4184-a617-bc25ed6c1b0d	202609RW000001	Finished	2026-09-26 17:36:23.553	2026-09-27 12:13:26.434	2026-09-26 17:36:23.553813
ce4843a6-b10b-44e0-be79-549388734326	202609RW000001	Finished	2026-09-27 12:13:26.443	\N	2026-09-27 12:13:26.444413
154a4b78-cef2-40a6-912a-b3682303d959	202608RW000002	Arrived	2026-08-28 07:29:59.103	2026-09-27 12:20:53.46	2026-08-28 07:29:59.104398
f3f21fed-f6f9-486e-b311-50d53649087d	202608AA000001	In Progress	2026-08-26 16:06:17.152	2026-09-28 08:52:27.051	2026-08-26 16:06:17.152541
0a2e6d4a-9149-4f7d-8552-d23eaa3ea5d4	202608RW000002	In Progress	2026-09-27 12:20:53.465	2026-09-28 08:52:27.061	2026-09-27 12:20:53.466215
8cda8244-6f3e-4170-bc9d-06c5ddb9d807	202608RW000001	In Progress	2026-08-27 15:15:42.921	2026-09-28 08:52:27.067	2026-08-27 15:15:42.922294
060801b8-be58-4eb5-bc5a-0a9204180714	202608AA000003	In Progress	2026-08-29 07:56:11.106	2026-09-28 08:52:27.072	2026-08-29 07:56:11.107027
46b24353-a205-4728-9a59-1548f4e6d045	202611RW000001	Arrived	2026-11-14 03:22:16.971	2026-11-14 03:23:02.397	2026-11-14 03:22:16.972296
14225e5e-1e69-4267-8c8d-15608571bae8	202611RW000001	In Progress	2026-11-14 03:23:02.402	2026-11-14 03:27:16.024	2026-11-14 03:23:02.403019
d34b45ee-fa1b-461f-9d61-9ffbba8cfb61	202611RW000001	Finished	2026-11-14 03:27:16.052	\N	2026-11-14 03:27:16.052653
5cc76a71-6be9-4861-94b7-d6fa4d00e62c	202611RW000002	Arrived	2026-11-27 12:38:49.037	2026-11-27 12:39:17.063	2026-11-27 12:38:49.038262
59c8b274-cc16-46f0-9eb2-e4fc9864b773	202611RW000002	In Progress	2026-11-27 12:39:17.068	2026-11-27 12:50:36.667	2026-11-27 12:39:17.069277
379a90f7-2b21-4b1f-bce4-498525213bb2	202611RW000002	Finished	2026-11-27 12:54:22.407	\N	2026-11-27 12:54:22.407872
650efc97-d379-4403-8034-5b8abd4ccf3c	202609AA000001	Arrived	2026-09-28 08:56:26.569	2026-11-28 06:42:28.54	2026-09-28 08:56:26.570278
72e96cbe-6ff1-40a4-9884-bec419129144	202612RW000001	Arrived	2026-12-05 17:40:21.215	2026-12-07 12:21:12.879	2026-12-05 17:40:21.216865
d885ea1b-c5fa-450b-a463-0f1c17b9b75f	202612A000001	Arrived	2026-12-11 13:33:57.819	2026-12-11 14:06:56.034	2026-12-11 13:33:57.820234
90c9336d-e82d-4ecd-aaf8-e726dc6880e5	202612A000001	In Progress	2026-12-11 14:06:56.041	\N	2026-12-11 14:06:56.042148
d0f1eb8b-799f-4ee6-a848-f24668d5e82e	202612A000002	Arrived	2026-12-12 12:31:43.445	2026-12-12 12:31:55.951	2026-12-12 12:31:43.445687
26838f52-f023-4b2d-b396-65c3ede5a50d	202612A000002	In Progress	2026-12-12 12:31:55.955	2026-12-12 12:36:20.35	2026-12-12 12:31:55.955615
be03d876-1e68-4390-b93e-615d431d0f36	202612A000002	Finished	2026-12-12 12:36:20.355	2026-12-12 12:36:20.355	2026-12-12 12:36:20.355722
6136c086-3ced-4810-ad80-ed47fd628a3a	202612A000002	Finished	2026-12-12 12:38:44.156	2026-12-12 12:38:44.156	2026-12-12 12:38:44.156765
\.


--
-- Data for Name: terminology_master; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.terminology_master (id, system, code, display) FROM stdin;
7f547bba-0a2f-47d3-bc24-01449ae0e361	SNOMED	161442007	H/O: hyperthyroidism
bc7f15ea-c6df-482c-9796-beb33874d5ad	SNOMED	433496008	Family history of trigeminal neuralgia
64df97f8-0a83-4268-a48e-93be4bc689b8	SNOMED	161535005	H/O: liver disease
db29488d-1fa5-4439-a816-e2a51e061cbc	SNOMED	33008008	Dust
287a33fd-f4a4-44c4-b618-fa7bb66dfcd9	KFA	93026847	Melatonin 0,5 mg Tablet (NUTRIMORE MELATONIN)
4b3638ad-d57c-4480-895a-cb604a84a9d5	SNOMED	1380320004	Adverse childhood experience
7a769afc-1d5a-426e-9cc9-fa1533f92d89	SNOMED	247079003	Red reflex absent
fe1d0bee-2ea3-41c8-b195-ec4bc3691a03	SNOMED	418019003	Accidental event
e31c69a4-52f6-436c-8d7b-8b0aa1f4450c	SNOMED	229572000	Wax treatment
15e107ce-2de9-492f-8ede-7db897260e1c	SNOMED	737037004	PIK3CA related overgrowth syndrome
e9994fba-e53c-4328-8592-50a5be74989a	SNOMED	698851003	SOX2 anophthalmia syndrome
65c199ac-84dd-4ef3-abca-c9bf9006f6f7	KFA	93014608	Tretinoin 0,05% Krim (10 g, ESTERA 0.5 mg/g)
104d6268-f762-498a-94f5-4b63efbc2e50	SNOMED	5102002	Agenesis of corpus callosum
9a3ce649-0247-4479-a2ce-e94421b39ddd	SNOMED	25064002	Headache
6fb67f65-ea73-46ef-bb01-f43986f87af0	KFA	93023278	Thiamine Hydrochloride 1,4 mg / Riboflavin 1,6 mg / Nicotinamide 15 mg / Cyanocobalamin 2,4 mg / Folic Acid 400 mcg / Ferric Sodium EDTA 15 mg / Manganese Sulfate 0,65 mg/15 mL Sirup (300 mL, SAKATONIK ACTIV MULRIVITAMIN ZAT BESI)
ed965363-5e82-4721-8abc-0be604bab703	KFA	93025974	Cholecalciferol 400 IU/5 mL Cairan Obat Dalam (NUTRIMAX VITAMIN D3 400 IU)
dee18cce-e0f3-4a3b-aa84-69a5817e0cca	SNOMED	359788000	Antinuclear antibody measurement
ae04791c-9684-475a-85d7-b8719bedc793	SNOMED	226789007	Breast milk
130ecf04-eb30-4688-b123-3c83f9df830b	SNOMED	724182003	Paracetamol crystal
54006c3e-0bd8-46b1-882f-181451371064	SNOMED	66566004	Gastrointestinal hormone receptor
17a8ad33-1e8b-4dbe-aa94-0bba56896d57	SNOMED	130694004	Neurolysin
e1ee4543-87d8-4bee-a20a-0bf369ec2f0a	SNOMED	255640000	Biocide
fec318db-e98f-458a-86fb-9eda9e6ffe66	SNOMED	259940007	Endothelial antibody
35e58d5f-bf1a-4b55-a9c7-fdbefa37c11a	SNOMED	82319005	Acyl-CoA dehydrogenase deficiency
13339cb0-2b53-4662-a547-8a2530d204d4	SNOMED	119776000	Aorta closure
715858dc-df6b-47ee-a34b-6a2fee03ddf7	SNOMED	691491000119105	H/O: oesophagitis
c82cd2f9-eb48-4f27-8425-dc60a0ac0b9f	SNOMED	275526006	History of cerebrovascular accident
73ba5476-dd9a-4725-9966-73e9e53c81e3	KFA	93015366	Paracetamol 500 mg Tablet (PARACETAMOL TABLET 500 MG, STRIP)
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: oratio
--

COPY public.users (id, name, username, password_hash, role, doctor_code, profile_image_url, is_active, created_at, updated_at, ihs_practitioner_id) FROM stdin;
27cede71-fdf1-4010-bf63-26df430e765b	Administrator	admin	$argon2id$v=19$m=65536,t=3,p=4$kQ8Y46t1VxZwHKsq2QcOpA$kyHVuBdtpoNunjT17HBwdUmBQxGaPclZUprWMpqhklU	admin	\N	\N	t	2026-08-26 15:54:00.748829	2026-08-26 15:54:00.748829	\N
8eb592b9-0015-4e40-91bc-7bb8084135e8	esa	esa	$argon2id$v=19$m=65536,t=3,p=4$heF06T/vdEuErRcKoP94KA$bCrbodDmAKGrC4ZkuvTWHOE8Mw9Sdi6Wy4cU4eqRRJQ	suster	\N	\N	t	2026-08-26 15:54:48.103945	2026-08-26 15:54:48.103945	\N
37dece90-99a5-4105-a41b-e7325da0a29e	kasir	kasir	$argon2id$v=19$m=65536,t=3,p=4$Pf5BoDkxEXu2Awzs9DaaBA$nM1JspQXBZXiX63x8A7Awb7vnmsbV82VbMMGM03gxgs	kasir	\N	\N	t	2026-08-26 16:00:56.41599	2026-08-26 16:00:56.41599	\N
da28d901-d19d-4196-a6f5-e9f6ef45944f	Rossy Wihardja	rw	$argon2id$v=19$m=65536,t=3,p=4$zXb2rnAJ+7rVNwfrMHiNGw$txO6SOgUMr9na4rmuSZCgTClHH/y97KcjEU71EPnAfM	dokter	RW	\N	t	2026-08-27 07:03:03.343526	2026-08-27 15:17:28.691	\N
04508159-804f-42a9-bbcd-ddc583fcce85	Asri Arumsari	aa	$argon2id$v=19$m=65536,t=3,p=4$8sMt9d5KgXct5jNyZ/PMCw$X5EhGNRS5YFmzQeril11j2kN/r/yJE8Wi+nbCR9+Fes	dokter	AA	\N	t	2026-08-26 15:57:25.832502	2026-08-27 15:18:23.841	\N
7b87ac13-65ba-4f94-bb60-764c166e30b0	dr. Alexander	A	$argon2id$v=19$m=65536,t=3,p=4$94h5qZNhvGJR+2d8+252gQ$jrpPT9hQv3ppV8UBrV+oLs1sUVEbt//UzPf1hmMmlT8	dokter	A	\N	t	2026-12-11 13:33:28.559098	2026-12-11 13:33:28.559098	10009880728
\.


--
-- Name: __drizzle_migrations_id_seq; Type: SEQUENCE SET; Schema: drizzle; Owner: oratio
--

SELECT pg_catalog.setval('drizzle.__drizzle_migrations_id_seq', 10, true);


--
-- Name: __drizzle_migrations __drizzle_migrations_pkey; Type: CONSTRAINT; Schema: drizzle; Owner: oratio
--

ALTER TABLE ONLY drizzle.__drizzle_migrations
    ADD CONSTRAINT __drizzle_migrations_pkey PRIMARY KEY (id);


--
-- Name: auth_audit_logs auth_audit_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.auth_audit_logs
    ADD CONSTRAINT auth_audit_logs_pkey PRIMARY KEY (id);


--
-- Name: chat_conversations chat_conversations_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.chat_conversations
    ADD CONSTRAINT chat_conversations_pkey PRIMARY KEY (id);


--
-- Name: chat_messages chat_messages_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.chat_messages
    ADD CONSTRAINT chat_messages_pkey PRIMARY KEY (id);


--
-- Name: doctor_items doctor_items_doctor_id_item_id_pk; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.doctor_items
    ADD CONSTRAINT doctor_items_doctor_id_item_id_pk PRIMARY KEY (doctor_id, item_id);


--
-- Name: doctor_suster doctor_suster_doctor_id_suster_id_pk; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.doctor_suster
    ADD CONSTRAINT doctor_suster_doctor_id_suster_id_pk PRIMARY KEY (doctor_id, suster_id);


--
-- Name: documents documents_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_pkey PRIMARY KEY (id);


--
-- Name: encounter_items encounter_items_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_items
    ADD CONSTRAINT encounter_items_pkey PRIMARY KEY (id);


--
-- Name: encounter_odontograms encounter_odontograms_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_odontograms
    ADD CONSTRAINT encounter_odontograms_pkey PRIMARY KEY (id);


--
-- Name: encounter_prescriptions encounter_prescriptions_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_prescriptions
    ADD CONSTRAINT encounter_prescriptions_pkey PRIMARY KEY (id);


--
-- Name: encounter_referrals encounter_referrals_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_referrals
    ADD CONSTRAINT encounter_referrals_pkey PRIMARY KEY (id);


--
-- Name: encounters encounters_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_pkey PRIMARY KEY (id);


--
-- Name: items items_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.items
    ADD CONSTRAINT items_pkey PRIMARY KEY (id);


--
-- Name: locations locations_code_unique; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.locations
    ADD CONSTRAINT locations_code_unique UNIQUE (code);


--
-- Name: locations locations_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.locations
    ADD CONSTRAINT locations_pkey PRIMARY KEY (id);


--
-- Name: notification_reads notification_reads_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.notification_reads
    ADD CONSTRAINT notification_reads_pkey PRIMARY KEY (id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);


--
-- Name: odontogram_diagnoses odontogram_diagnoses_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_diagnoses
    ADD CONSTRAINT odontogram_diagnoses_pkey PRIMARY KEY (id);


--
-- Name: odontogram_procedures odontogram_procedures_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_procedures
    ADD CONSTRAINT odontogram_procedures_pkey PRIMARY KEY (id);


--
-- Name: odontogram_restoration_surfaces odontogram_restoration_surfaces_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_restoration_surfaces
    ADD CONSTRAINT odontogram_restoration_surfaces_pkey PRIMARY KEY (id);


--
-- Name: odontogram_restorations odontogram_restorations_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_restorations
    ADD CONSTRAINT odontogram_restorations_pkey PRIMARY KEY (id);


--
-- Name: odontogram_surfaces odontogram_surfaces_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_surfaces
    ADD CONSTRAINT odontogram_surfaces_pkey PRIMARY KEY (id);


--
-- Name: odontogram_teeth odontogram_teeth_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_teeth
    ADD CONSTRAINT odontogram_teeth_pkey PRIMARY KEY (id);


--
-- Name: patient_allergy patient_allergy_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_allergy
    ADD CONSTRAINT patient_allergy_pkey PRIMARY KEY (id);


--
-- Name: patient_disease_history patient_disease_history_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_disease_history
    ADD CONSTRAINT patient_disease_history_pkey PRIMARY KEY (id);


--
-- Name: patient_medication patient_medication_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_medication
    ADD CONSTRAINT patient_medication_pkey PRIMARY KEY (id);


--
-- Name: patients patients_nik_unique; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_nik_unique UNIQUE (nik);


--
-- Name: patients patients_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_pkey PRIMARY KEY (id);


--
-- Name: payments payments_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_pkey PRIMARY KEY (id);


--
-- Name: refresh_tokens refresh_tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id);


--
-- Name: shifts shifts_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.shifts
    ADD CONSTRAINT shifts_pkey PRIMARY KEY (id);


--
-- Name: status_history status_history_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.status_history
    ADD CONSTRAINT status_history_pkey PRIMARY KEY (id);


--
-- Name: terminology_master terminology_master_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.terminology_master
    ADD CONSTRAINT terminology_master_pkey PRIMARY KEY (id);


--
-- Name: chat_conversations uq_chat_participants; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.chat_conversations
    ADD CONSTRAINT uq_chat_participants UNIQUE (participant_a, participant_b);


--
-- Name: encounter_items uq_encounter_item; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_items
    ADD CONSTRAINT uq_encounter_item UNIQUE (encounter_id, item_id);


--
-- Name: notification_reads uq_notification_read; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.notification_reads
    ADD CONSTRAINT uq_notification_read UNIQUE (notification_id, user_id);


--
-- Name: odontogram_teeth uq_odontogram_tooth; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_teeth
    ADD CONSTRAINT uq_odontogram_tooth UNIQUE (odontogram_id, tooth_number);


--
-- Name: odontogram_restoration_surfaces uq_restoration_surface; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_restoration_surfaces
    ADD CONSTRAINT uq_restoration_surface UNIQUE (restoration_id, surface_id);


--
-- Name: terminology_master uq_terminology_system_code; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.terminology_master
    ADD CONSTRAINT uq_terminology_system_code UNIQUE (system, code);


--
-- Name: odontogram_diagnoses uq_tooth_icd10; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_diagnoses
    ADD CONSTRAINT uq_tooth_icd10 UNIQUE (tooth_id, icd10_id);


--
-- Name: odontogram_procedures uq_tooth_icd9cm; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_procedures
    ADD CONSTRAINT uq_tooth_icd9cm UNIQUE (tooth_id, icd9cm_id);


--
-- Name: odontogram_surfaces uq_tooth_surface; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_surfaces
    ADD CONSTRAINT uq_tooth_surface UNIQUE (tooth_id, surface);


--
-- Name: users users_doctor_code_unique; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_doctor_code_unique UNIQUE (doctor_code);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users users_username_unique; Type: CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_unique UNIQUE (username);


--
-- Name: auth_audit_logs auth_audit_logs_user_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.auth_audit_logs
    ADD CONSTRAINT auth_audit_logs_user_id_users_id_fk FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;


--
-- Name: chat_conversations chat_conversations_participant_a_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.chat_conversations
    ADD CONSTRAINT chat_conversations_participant_a_users_id_fk FOREIGN KEY (participant_a) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: chat_conversations chat_conversations_participant_b_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.chat_conversations
    ADD CONSTRAINT chat_conversations_participant_b_users_id_fk FOREIGN KEY (participant_b) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: chat_messages chat_messages_conversation_id_chat_conversations_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.chat_messages
    ADD CONSTRAINT chat_messages_conversation_id_chat_conversations_id_fk FOREIGN KEY (conversation_id) REFERENCES public.chat_conversations(id) ON DELETE CASCADE;


--
-- Name: chat_messages chat_messages_sender_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.chat_messages
    ADD CONSTRAINT chat_messages_sender_id_users_id_fk FOREIGN KEY (sender_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: doctor_items doctor_items_doctor_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.doctor_items
    ADD CONSTRAINT doctor_items_doctor_id_users_id_fk FOREIGN KEY (doctor_id) REFERENCES public.users(id);


--
-- Name: doctor_items doctor_items_item_id_items_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.doctor_items
    ADD CONSTRAINT doctor_items_item_id_items_id_fk FOREIGN KEY (item_id) REFERENCES public.items(id);


--
-- Name: doctor_suster doctor_suster_doctor_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.doctor_suster
    ADD CONSTRAINT doctor_suster_doctor_id_users_id_fk FOREIGN KEY (doctor_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: doctor_suster doctor_suster_suster_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.doctor_suster
    ADD CONSTRAINT doctor_suster_suster_id_users_id_fk FOREIGN KEY (suster_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: documents documents_encounter_id_encounters_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_encounter_id_encounters_id_fk FOREIGN KEY (encounter_id) REFERENCES public.encounters(id) ON DELETE SET NULL;


--
-- Name: documents documents_patient_id_patients_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_patient_id_patients_id_fk FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON DELETE SET NULL;


--
-- Name: documents documents_uploaded_by_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_uploaded_by_users_id_fk FOREIGN KEY (uploaded_by) REFERENCES public.users(id);


--
-- Name: encounter_items encounter_items_encounter_id_encounters_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_items
    ADD CONSTRAINT encounter_items_encounter_id_encounters_id_fk FOREIGN KEY (encounter_id) REFERENCES public.encounters(id) ON DELETE CASCADE;


--
-- Name: encounter_items encounter_items_item_id_items_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_items
    ADD CONSTRAINT encounter_items_item_id_items_id_fk FOREIGN KEY (item_id) REFERENCES public.items(id) ON DELETE RESTRICT;


--
-- Name: encounter_odontograms encounter_odontograms_encounter_id_encounters_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_odontograms
    ADD CONSTRAINT encounter_odontograms_encounter_id_encounters_id_fk FOREIGN KEY (encounter_id) REFERENCES public.encounters(id) ON DELETE CASCADE;


--
-- Name: encounter_prescriptions encounter_prescriptions_encounter_id_encounters_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_prescriptions
    ADD CONSTRAINT encounter_prescriptions_encounter_id_encounters_id_fk FOREIGN KEY (encounter_id) REFERENCES public.encounters(id) ON DELETE CASCADE;


--
-- Name: encounter_prescriptions encounter_prescriptions_terminology_id_terminology_master_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_prescriptions
    ADD CONSTRAINT encounter_prescriptions_terminology_id_terminology_master_id_fk FOREIGN KEY (terminology_id) REFERENCES public.terminology_master(id);


--
-- Name: encounter_referrals encounter_referrals_encounter_id_encounters_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounter_referrals
    ADD CONSTRAINT encounter_referrals_encounter_id_encounters_id_fk FOREIGN KEY (encounter_id) REFERENCES public.encounters(id) ON DELETE CASCADE;


--
-- Name: encounters encounters_doctor_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_doctor_id_users_id_fk FOREIGN KEY (doctor_id) REFERENCES public.users(id);


--
-- Name: encounters encounters_encounter_reason_id_terminology_master_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_encounter_reason_id_terminology_master_id_fk FOREIGN KEY (encounter_reason_id) REFERENCES public.terminology_master(id);


--
-- Name: encounters encounters_encounter_referral_id_encounter_referrals_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_encounter_referral_id_encounter_referrals_id_fk FOREIGN KEY (encounter_referral_id) REFERENCES public.encounter_referrals(id);


--
-- Name: encounters encounters_kasir_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_kasir_id_users_id_fk FOREIGN KEY (kasir_id) REFERENCES public.users(id);


--
-- Name: encounters encounters_location_id_locations_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_location_id_locations_id_fk FOREIGN KEY (location_id) REFERENCES public.locations(id);


--
-- Name: encounters encounters_patient_id_patients_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_patient_id_patients_id_fk FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON DELETE CASCADE;


--
-- Name: encounters encounters_soap_document_id_documents_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.encounters
    ADD CONSTRAINT encounters_soap_document_id_documents_id_fk FOREIGN KEY (soap_document_id) REFERENCES public.documents(id);


--
-- Name: notification_reads notification_reads_notification_id_notifications_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.notification_reads
    ADD CONSTRAINT notification_reads_notification_id_notifications_id_fk FOREIGN KEY (notification_id) REFERENCES public.notifications(id) ON DELETE CASCADE;


--
-- Name: notification_reads notification_reads_user_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.notification_reads
    ADD CONSTRAINT notification_reads_user_id_users_id_fk FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: notifications notifications_created_by_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_created_by_users_id_fk FOREIGN KEY (created_by) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: odontogram_diagnoses odontogram_diagnoses_icd10_id_terminology_master_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_diagnoses
    ADD CONSTRAINT odontogram_diagnoses_icd10_id_terminology_master_id_fk FOREIGN KEY (icd10_id) REFERENCES public.terminology_master(id) ON DELETE CASCADE;


--
-- Name: odontogram_diagnoses odontogram_diagnoses_tooth_id_odontogram_teeth_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_diagnoses
    ADD CONSTRAINT odontogram_diagnoses_tooth_id_odontogram_teeth_id_fk FOREIGN KEY (tooth_id) REFERENCES public.odontogram_teeth(id) ON DELETE CASCADE;


--
-- Name: odontogram_procedures odontogram_procedures_icd9cm_id_terminology_master_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_procedures
    ADD CONSTRAINT odontogram_procedures_icd9cm_id_terminology_master_id_fk FOREIGN KEY (icd9cm_id) REFERENCES public.terminology_master(id) ON DELETE CASCADE;


--
-- Name: odontogram_procedures odontogram_procedures_tooth_id_odontogram_teeth_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_procedures
    ADD CONSTRAINT odontogram_procedures_tooth_id_odontogram_teeth_id_fk FOREIGN KEY (tooth_id) REFERENCES public.odontogram_teeth(id) ON DELETE CASCADE;


--
-- Name: odontogram_restoration_surfaces odontogram_restoration_surfaces_restoration_id_odontogram_resto; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_restoration_surfaces
    ADD CONSTRAINT odontogram_restoration_surfaces_restoration_id_odontogram_resto FOREIGN KEY (restoration_id) REFERENCES public.odontogram_restorations(id) ON DELETE CASCADE;


--
-- Name: odontogram_restoration_surfaces odontogram_restoration_surfaces_surface_id_odontogram_surfaces_; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_restoration_surfaces
    ADD CONSTRAINT odontogram_restoration_surfaces_surface_id_odontogram_surfaces_ FOREIGN KEY (surface_id) REFERENCES public.odontogram_surfaces(id) ON DELETE CASCADE;


--
-- Name: odontogram_restorations odontogram_restorations_tooth_id_odontogram_teeth_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_restorations
    ADD CONSTRAINT odontogram_restorations_tooth_id_odontogram_teeth_id_fk FOREIGN KEY (tooth_id) REFERENCES public.odontogram_teeth(id) ON DELETE CASCADE;


--
-- Name: odontogram_surfaces odontogram_surfaces_tooth_id_odontogram_teeth_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_surfaces
    ADD CONSTRAINT odontogram_surfaces_tooth_id_odontogram_teeth_id_fk FOREIGN KEY (tooth_id) REFERENCES public.odontogram_teeth(id) ON DELETE CASCADE;


--
-- Name: odontogram_teeth odontogram_teeth_odontogram_id_encounter_odontograms_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.odontogram_teeth
    ADD CONSTRAINT odontogram_teeth_odontogram_id_encounter_odontograms_id_fk FOREIGN KEY (odontogram_id) REFERENCES public.encounter_odontograms(id) ON DELETE CASCADE;


--
-- Name: patient_allergy patient_allergy_patient_id_patients_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_allergy
    ADD CONSTRAINT patient_allergy_patient_id_patients_id_fk FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON DELETE CASCADE;


--
-- Name: patient_allergy patient_allergy_recorded_by_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_allergy
    ADD CONSTRAINT patient_allergy_recorded_by_users_id_fk FOREIGN KEY (recorded_by) REFERENCES public.users(id);


--
-- Name: patient_allergy patient_allergy_substance_id_terminology_master_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_allergy
    ADD CONSTRAINT patient_allergy_substance_id_terminology_master_id_fk FOREIGN KEY (substance_id) REFERENCES public.terminology_master(id);


--
-- Name: patient_disease_history patient_disease_history_patient_id_patients_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_disease_history
    ADD CONSTRAINT patient_disease_history_patient_id_patients_id_fk FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON DELETE CASCADE;


--
-- Name: patient_disease_history patient_disease_history_terminology_id_terminology_master_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_disease_history
    ADD CONSTRAINT patient_disease_history_terminology_id_terminology_master_id_fk FOREIGN KEY (terminology_id) REFERENCES public.terminology_master(id);


--
-- Name: patient_medication patient_medication_patient_id_patients_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_medication
    ADD CONSTRAINT patient_medication_patient_id_patients_id_fk FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON DELETE CASCADE;


--
-- Name: patient_medication patient_medication_terminology_id_terminology_master_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patient_medication
    ADD CONSTRAINT patient_medication_terminology_id_terminology_master_id_fk FOREIGN KEY (terminology_id) REFERENCES public.terminology_master(id);


--
-- Name: patients patients_kasir_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_kasir_id_users_id_fk FOREIGN KEY (kasir_id) REFERENCES public.users(id);


--
-- Name: patients patients_profile_document_id_documents_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_profile_document_id_documents_id_fk FOREIGN KEY (profile_document_id) REFERENCES public.documents(id);


--
-- Name: payments payments_cashier_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_cashier_id_users_id_fk FOREIGN KEY (cashier_id) REFERENCES public.users(id);


--
-- Name: payments payments_doctor_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_doctor_id_users_id_fk FOREIGN KEY (doctor_id) REFERENCES public.users(id);


--
-- Name: payments payments_encounter_id_encounters_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_encounter_id_encounters_id_fk FOREIGN KEY (encounter_id) REFERENCES public.encounters(id) ON DELETE RESTRICT;


--
-- Name: payments payments_proof_document_id_documents_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_proof_document_id_documents_id_fk FOREIGN KEY (proof_document_id) REFERENCES public.documents(id) ON DELETE SET NULL;


--
-- Name: refresh_tokens refresh_tokens_user_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_user_id_users_id_fk FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: shifts shifts_user_id_users_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.shifts
    ADD CONSTRAINT shifts_user_id_users_id_fk FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: status_history status_history_encounter_id_encounters_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: oratio
--

ALTER TABLE ONLY public.status_history
    ADD CONSTRAINT status_history_encounter_id_encounters_id_fk FOREIGN KEY (encounter_id) REFERENCES public.encounters(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict qO49c4xo5moKHcC3D6IU7opVPTjVhdIYscwRxuegiepb5G6Dbb2dVrCSPa07itH

