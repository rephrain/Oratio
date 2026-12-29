<script>
	import { page } from "$app/stores";
	import { onMount } from "svelte";
	import DataTable from "$lib/components/Tables/DataTable.svelte";
	import { formatDate, formatCurrency, getWhatsAppUrl } from "$lib/utils/formatters.js";
	import { STATUS_COLORS } from "$lib/utils/constants.js";

	const patientId = $page.params.patientId;
	let patient = null;
	let encounters = [];
	let loading = true;
	let satusehatFilter = ""; // '', 'yes', 'no'

	$: filteredEncounters = encounters.filter((e) => {
		if (satusehatFilter === "yes") return !!e.encounter?.send_to_satusehat;
		if (satusehatFilter === "no") return !e.encounter?.send_to_satusehat;
		return true;
	});

	async function loadPatient() {
		try {
			const res = await fetch(
				`/api/patients?search=${patientId}&limit=1`,
			);
			const data = await res.json();
			patient = data.data?.[0] || null;

			const encRes = await fetch(
				`/api/encounters?patient_id=${patientId}&limit=50`,
			);
			const encData = await encRes.json();
			encounters = encData.data || [];
		} catch (err) {
			console.error(err);
		} finally {
			loading = false;
		}
	}

	const encColumns = [
		{ key: "id", label: "ID", sortable: true, format: (_, r) => r.encounter?.id || "-" },
		{
			key: "date",
			label: "Tanggal",
			sortable: true,
			format: (_, r) => formatDate(r.encounter?.created_at),
		},
		{
			key: "status",
			label: "Status",
			sortable: true,
			format: (_, r) => r.encounter?.status || "-",
		},
		{
			key: "mode",
			label: "Mode",
			sortable: true,
			format: (_, r) => r.encounter?.form_mode || "-",
		},
		{
			key: "doctor",
			label: "Dokter",
			sortable: true,
			format: (_, r) => r.doctor_name || "-",
		},
		{
			key: "satusehat",
			label: "SATUSEHAT",
			sortable: true,
			format: (_, r) =>
				r.encounter?.send_to_satusehat
					? r.encounter?.satusehat_encounter_id
						? "✓ Kirim (Terkirim)"
						: "✓ Kirim SATUSEHAT"
					: "-",
		},
	];

	onMount(loadPatient);
</script>

<svelte:head>
	<title>Pasien {patientId} — Oratio Clinic</title>
</svelte:head>

<div>
	<div class="flex items-center justify-between mb-6">
		<h1 class="page-title" style="margin: 0;">Detail Pasien</h1>
		<a href="/dokter" class="btn btn-secondary">← Kembali</a>
	</div>

	{#if loading}
		<div style="text-align: center; padding: var(--space-16);">
			<div class="spinner spinner-lg" style="margin: 0 auto;"></div>
		</div>
	{:else if patient}
		<div class="card mb-6">
			<h3 class="card-title mb-4">📋 Informasi Pasien</h3>
			<div class="grid grid-3 gap-4">
				<div>
					<span class="text-sm text-muted">No. RM</span>
					<p class="font-semibold">{patient.id}</p>
				</div>
				<div>
					<span class="text-sm text-muted">Nama</span>
					<p class="font-semibold">{patient.nama_lengkap}</p>
				</div>
				<div>
					<span class="text-sm text-muted">Patient ID</span>
					<p>{patient.id || "-"}</p>
				</div>
				<div>
					<span class="text-sm text-muted">Tanggal Lahir</span>
					<p>{patient.birth_date || "-"}</p>
				</div>
				<div>
					<span class="text-sm text-muted">Jenis Kelamin</span>
					<p>
						{patient.gender === "male" ? "Laki-laki" : "Perempuan"}
					</p>
				</div>
				<div>
					<span class="text-sm text-muted">Gol. Darah</span>
					<p>{patient.blood_type || "-"}{patient.rhesus || ""}</p>
				</div>
				<div>
					<span class="text-sm text-muted">Telepon</span>
					<p>
						{#if patient.handphone}
							<a
								href={getWhatsAppUrl(patient.handphone)}
								target="_blank"
								style="color: #10b981; text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;"
							>
								<span class="material-symbols-outlined" style="font-size: 16px;">chat</span>
								{patient.handphone}
							</a>
						{:else}
							-
						{/if}
					</p>
				</div>
				<div>
					<span class="text-sm text-muted">Email</span>
					<p>
						{#if patient.email}
							<a
								href="mailto:{patient.email}"
								style="color: var(--primary, #10b981); text-decoration: none; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;"
							>
								<span class="material-symbols-outlined" style="font-size: 16px;">mail</span>
								{patient.email}
							</a>
						{:else}
							-
						{/if}
					</p>
				</div>
				<div>
					<span class="text-sm text-muted">Alamat</span>
					<p>{patient.address || "-"}</p>
				</div>
			</div>
		</div>

		<div class="card">
			<div class="flex flex-wrap items-center justify-between gap-3 mb-4">
				<h3 class="card-title m-0">📊 Riwayat Encounter</h3>
				<select
					bind:value={satusehatFilter}
					class="text-sm py-1.5 px-3 border border-slate-200 rounded-md bg-white focus:ring-primary focus:border-primary outline-none"
				>
					<option value="">Semua SATUSEHAT</option>
					<option value="yes">Kirim ke SATUSEHAT</option>
					<option value="no">Tidak Dikirim</option>
				</select>
			</div>
			<DataTable
				data={filteredEncounters}
				columns={encColumns}
				total={filteredEncounters.length}
				limit={100}
				searchable={true}
				clientSide={true}
			/>
		</div>
	{:else}
		<div class="empty-state">
			<div class="empty-state-icon">❌</div>
			<div class="empty-state-title">Pasien tidak ditemukan</div>
		</div>
	{/if}
</div>
