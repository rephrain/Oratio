<script>
	import { onMount, onDestroy } from "svelte";
	import { goto } from "$app/navigation";
	import DataTable from "$lib/components/Tables/DataTable.svelte";
	import SearchableSelect from "$lib/components/Forms/SearchableSelect.svelte";
	import RichSelect from "$lib/components/Forms/RichSelect.svelte";
	import SatusehatBadge from "$lib/components/UI/SatusehatBadge.svelte";
	import { createRealtimeList } from "$lib/stores/realtimeStore.js";
	import { QUEUE_COLUMNS, STATUS_COLORS } from "$lib/utils/constants.js";
	import {
		formatElapsedTime,
		getWaitTimeClass,
		formatTime,
		getJakartaDateString,
	} from "$lib/utils/formatters.js";

	let encountersStore;
	let encounters = [];
	let loading = true;
	let viewMode = "board"; // 'board' | 'table'
	let filterDate = getJakartaDateString();
	let filterDoctor = "";
	let doctorOptions = [];

	let showCancelModal = false;
	let selectedCancelEncounter = null;
	let cancelling = false;

	function openCancelModal(item) {
		selectedCancelEncounter = item;
		showCancelModal = true;
	}

	async function confirmCancelQueue() {
		if (!selectedCancelEncounter || cancelling) return;
		cancelling = true;
		try {
			const res = await fetch(
				`/api/encounters/${selectedCancelEncounter.encounter.id}`,
				{
					method: "DELETE",
				},
			);
			const data = await res.json();
			if (!res.ok) {
				alert(data.message || "Gagal menghapus antrian");
				return;
			}
			encounters = encounters.filter(
				(e) => e.encounter.id !== selectedCancelEncounter.encounter.id,
			);
			showCancelModal = false;
			selectedCancelEncounter = null;
		} catch (err) {
			console.error("Failed to cancel queue:", err);
			alert("Terjadi kesalahan saat menghapus antrian.");
		} finally {
			cancelling = false;
		}
	}

	// Table View filters
	let tableDoctorFilter = "";
	let tableStatusFilter = "";
	const STATUS_OPTIONS = [
		{ value: "", label: "All Status" },
		{ value: "Planned", label: "Planned" },
		{ value: "In Progress", label: "In Progress" },
		{ value: "On Hold", label: "On Hold" },
		{ value: "Discharged", label: "Discharged" },
		{ value: "Completed", label: "Completed" },
		{ value: "Cancelled", label: "Cancelled" },
		{ value: "Discontinued", label: "Discontinued" },
	];

	$: filteredTableEncounters = encounters.filter((e) => {
		if (tableDoctorFilter && e.doctor_name !== tableDoctorFilter)
			return false;
		if (tableStatusFilter && e.encounter?.status !== tableStatusFilter) {
			return false;
		}
		return true;
	});

	let sortKey = "";
	let sortDesc = false;

	function handleSort(key) {
		if (sortKey === key) {
			sortDesc = !sortDesc;
		} else {
			sortKey = key;
			sortDesc = false;
		}
	}

	$: sortedTableEncounters = [...filteredTableEncounters].sort((a, b) => {
		if (!sortKey) return 0;
		let valA, valB;
		if (sortKey === "queue") {
			valA = a.encounter?.queue_number || 0;
			valB = b.encounter?.queue_number || 0;
		} else if (sortKey === "patient") {
			valA = a.patient_name || "";
			valB = b.patient_name || "";
		} else if (sortKey === "patient_id") {
			valA = a.patient?.id || "";
			valB = b.patient?.id || "";
		} else if (sortKey === "doctor") {
			valA = a.doctor_name || "";
			valB = b.doctor_name || "";
		} else if (sortKey === "status") {
			valA = a.encounter?.status || "";
			valB = b.encounter?.status || "";
		} else if (sortKey === "time") {
			valA = new Date(a.encounter?.created_at || 0).getTime();
			valB = new Date(b.encounter?.created_at || 0).getTime();
		} else if (sortKey === "dur") {
			valA = new Date(a.encounter?.created_at || 0).getTime();
			valB = new Date(b.encounter?.created_at || 0).getTime();
		}

		if (typeof valA === "string") valA = valA.toLowerCase();
		if (typeof valB === "string") valB = valB.toLowerCase();

		if (valA < valB) return sortDesc ? 1 : -1;
		if (valA > valB) return sortDesc ? -1 : 1;
		return 0;
	});

	// Summary counts
	$: waitingCount = encounters.filter((e) =>
		["Planned", "Arrived"].includes(e.encounter?.status),
	).length;
	$: inProgressCount = encounters.filter((e) =>
		["In Progress", "On Hold"].includes(e.encounter?.status),
	).length;
	$: dischargedCount = encounters.filter(
		(e) => e.encounter?.status === "Discharged",
	).length;
	$: completedCount = encounters.filter(
		(e) => e.encounter?.status === "Completed",
	).length;

	$: queueData = QUEUE_COLUMNS.map((col) => ({
		...col,
		items: encounters.filter((e) =>
			col.statuses.includes(e.encounter?.status),
		),
	}));

	async function setupEncountersRealtime() {
		if (encountersStore) encountersStore.destroy();

		const params = new URLSearchParams({ date: filterDate });
		if (filterDoctor) params.set("doctor_id", filterDoctor);

		encountersStore = createRealtimeList(`/api/encounters?${params}`, {
			rooms: ["queue"],
			events: {
				queue_created: (list, data) => [data, ...list],
				queue_updated: (list, data) =>
					list.map((e) =>
						e.encounter.id === data.id
							? {
									...e,
									encounter: {
										...e.encounter,
										status: data.status,
									},
								}
							: e,
					),
				queue_completed: (list, data) =>
					list.map((e) =>
						e.encounter.id === data.id
							? {
									...e,
									encounter: {
										...e.encounter,
										status: data.status,
									},
								}
							: e,
					),
				queue_cancelled: (list, data) =>
					list.filter((e) => e.encounter.id !== data.id),
			},
		});

		encountersStore.subscribe((val) => {
			encounters = val;
			loading = false;
		});

		await encountersStore.load();
	}

	async function loadEncounters() {
		await setupEncountersRealtime();
	}

	async function loadDoctors() {
		try {
			const res = await fetch(`/api/doctors`);
			const data = await res.json();
			const doctors = data.doctors || [];
			doctorOptions = [
				{ value: "", label: "All Doctors" },
				...doctors.map((d) => ({
					value: d.id,
					label: `${d.name}`,
					sublabel: d.doctor_code || "General Dentist",
					meta: {
						profile_image_url: d.profile_image_url,
						has_active_shift: d.has_active_shift,
						is_doctor: true,
					},
				})),
			];
		} catch (err) {
			console.error("Failed to load doctors:", err);
		}
	}

	onMount(() => {
		loadDoctors();
		setupEncountersRealtime();
	});

	onDestroy(() => {
		if (encountersStore) encountersStore.destroy();
	});

	const tableColumns = [
		{
			key: "queue",
			label: "No. Antrian",
			format: (_, row) => row.encounter?.queue_number || "-",
		},
		{
			key: "patient",
			label: "Nama Pasien",
			format: (_, row) => row.patient_name || "-",
		},
		{
			key: "patient_id",
			label: "Patient ID",
			format: (_, row) => row.patient?.id || "-",
		},
		{
			key: "doctor",
			label: "Dokter",
			format: (_, row) => row.doctor_name || "-",
		},
		{
			key: "status",
			label: "Status",
			format: (_, row) => row.encounter?.status || "-",
		},
		{
			key: "time",
			label: "Waktu Datang",
			format: (_, row) => formatTime(row.encounter?.created_at),
		},
	];
</script>

<div class="min-h-full xl:h-full flex flex-col">
	<!-- Summary Bar -->
	<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6 sm:mb-8 shrink-0">
		<div
			class="flex-1 min-w-[200px] bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4"
		>
			<div
				class="size-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center"
			>
				<span class="material-symbols-outlined">hourglass_empty</span>
			</div>
			<div>
				<p class="text-2xl font-bold text-slate-900">{waitingCount}</p>
				<p
					class="text-xs font-medium text-slate-500 uppercase tracking-wide"
				>
					Waiting
				</p>
			</div>
		</div>
		<div
			class="flex-1 min-w-[200px] bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4"
		>
			<div
				class="size-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"
			>
				<span class="material-symbols-outlined">vital_signs</span>
			</div>
			<div>
				<p class="text-2xl font-bold text-slate-900">
					{inProgressCount}
				</p>
				<p
					class="text-xs font-medium text-slate-500 uppercase tracking-wide"
				>
					In Progress
				</p>
			</div>
		</div>
		<div
			class="flex-1 min-w-[200px] bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4"
		>
			<div
				class="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center"
			>
				<span class="material-symbols-outlined">task_alt</span>
			</div>
			<div>
				<p class="text-2xl font-bold text-slate-900">
					{completedCount}
				</p>
				<p
					class="text-xs font-medium text-slate-500 uppercase tracking-wide"
				>
					Completed Today
				</p>
			</div>
		</div>
		<div
			class="flex-1 min-w-[200px] bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4"
		>
			<div
				class="size-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center"
			>
				<span class="material-symbols-outlined">event</span>
			</div>
			<div>
				<p class="text-2xl font-bold text-slate-900">
					{encounters.length}
				</p>
				<p
					class="text-xs font-medium text-slate-500 uppercase tracking-wide"
				>
					Total Appointments
				</p>
			</div>
		</div>
	</div>

	<!-- View Switcher & Title -->
	<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 shrink-0">
		<div>
			<h2 class="text-xl font-bold text-slate-900">Queue Management</h2>
			<p class="text-sm text-slate-500">
				Manage real-time patient status and flow
			</p>
		</div>
		<div class="flex flex-wrap items-center gap-3 w-full lg:w-auto">
			<div class="w-full sm:w-56">
				<RichSelect
					placeholder="All Doctors"
					options={doctorOptions}
					bind:value={filterDoctor}
					on:select={loadEncounters}
				/>
			</div>
			<input
				type="date"
				class="px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-primary/20 outline-none h-[42px]"
				bind:value={filterDate}
				on:change={loadEncounters}
			/>
			<div class="bg-white p-1 rounded-lg border border-slate-200 flex">
				<button
					class="px-4 py-2 {viewMode === 'board'
						? 'bg-primary text-white shadow-sm'
						: 'text-slate-500 hover:text-slate-700'} rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
					on:click={() => (viewMode = "board")}
				>
					<span class="material-symbols-outlined text-sm"
						>view_kanban</span
					>
					Queue Board
				</button>
				<button
					class="px-4 py-2 {viewMode === 'table'
						? 'bg-primary text-white shadow-sm'
						: 'text-slate-500 hover:text-slate-700'} rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
					on:click={() => (viewMode = "table")}
				>
					<span class="material-symbols-outlined text-sm"
						>format_list_bulleted</span
					>
					Appointment List
				</button>
			</div>
		</div>
	</div>

	{#if loading}
		<div
			class="flex-1 flex flex-col items-center justify-center text-slate-400"
		>
			<span
				class="material-symbols-outlined text-4xl animate-spin mb-2"
				style="animation: spin 1s linear infinite;">refresh</span
			>
			<p>Memuat antrian...</p>
		</div>
	{:else if viewMode === "board"}
		<!-- Kanban Board -->
		<div
			class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 flex-1 min-h-0 xl:overflow-hidden"
		>
			{#each queueData as column}
				{@const colLower = column.label.toLowerCase()}
				{@const dotColor =
					colLower.includes("waiting") ||
					colLower.includes("menunggu")
						? "bg-amber-400"
						: colLower.includes("progress") ||
							  colLower.includes("proses")
							? "bg-blue-500"
							: colLower.includes("discharge") ||
								  colLower.includes("pulang") ||
								  colLower.includes("pemeriksaan")
								? "bg-teal-500"
								: "bg-slate-300"}

				<div class="flex flex-col gap-4 overflow-hidden h-full">
					<div
						class="flex items-center justify-between px-2 shrink-0"
					>
						<h3
							class="font-semibold text-slate-700 flex items-center gap-2"
						>
							<span class="size-2 {dotColor} rounded-full"></span>
							{column.label}
							<span class="ml-1 text-slate-400 font-normal"
								>{column.items.length}</span
							>
						</h3>
					</div>
					<div
						class="flex flex-col gap-3 overflow-y-auto custom-scrollbar pr-2 pb-4"
					>
						{#each column.items as item}
							{#if colLower.includes("waiting") || colLower.includes("menunggu")}
								<!-- Waiting Card -->
								<div
									class="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:border-primary/50 transition-colors"
								>
									<div
										class="flex justify-between items-start mb-3"
									>
										<span
											class="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase"
											>Queue #{item.encounter
												.queue_number || "-"}</span
										>
										<span
											class="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full"
										>
											<span
												class="material-symbols-outlined text-[12px]"
												>schedule</span
											>
											{formatElapsedTime(
												item.encounter.created_at,
											)}
										</span>
									</div>
									<h4 class="font-bold text-slate-900 mb-1 flex items-center justify-between gap-2">
										<span class="truncate">{item.patient_name || "-"}</span>
										<SatusehatBadge sendToSatusehat={item.encounter?.send_to_satusehat} satusehatEncounterId={item.encounter?.satusehat_encounter_id} />
									</h4>
									<p
										class="text-xs text-slate-500 mb-4 flex items-center gap-1"
									>
										<span
											class="material-symbols-outlined text-[14px]"
											>medical_services</span
										>
										{item.doctor_name || "-"}
									</p>
									<div
										class="flex justify-between items-center border-t border-slate-100 pt-3"
									>
										<button
											class="text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2 py-1 rounded transition-colors flex items-center gap-1"
											on:click={() =>
												openCancelModal(item)}
											title="Hapus / Batalkan Antrian"
										>
											<span
												class="material-symbols-outlined text-[14px]"
												>delete</span
											>
											Hapus Antrian
										</button>
										<button
											class="text-xs font-semibold text-primary hover:underline"
											>Start Session</button
										>
									</div>
								</div>
							{:else if colLower.includes("progress") || colLower.includes("proses")}
								<!-- In Progress / On Hold Card -->
								<div
									class="p-4 rounded-lg border-2 shadow-sm transition-all {item
										.encounter.status === 'On Hold'
										? 'bg-amber-50/50 border-amber-400/30'
										: 'bg-primary/[0.02] border-primary/20'}"
								>
									<div
										class="flex justify-between items-start mb-3"
									>
										<span
											class="px-2 py-0.5 rounded text-[10px] font-bold uppercase {item
												.encounter.status === 'On Hold'
												? 'bg-amber-100 text-amber-700'
												: 'bg-primary/10 text-primary'}"
											>Queue #{item.encounter
												.queue_number || "-"}</span
										>
										{#if item.encounter.status === "On Hold"}
											<span
												class="flex items-center gap-1 text-[10px] font-semibold text-amber-600 bg-amber-100/50 px-2 py-0.5 rounded-full"
											>
												<span
													class="material-symbols-outlined text-[12px]"
													>pause_circle</span
												>
												Paused
											</span>
										{:else}
											<span
												class="flex items-center gap-1 text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full italic animate-pulse"
											>
												Treatment...
											</span>
										{/if}
									</div>
									<h4 class="font-bold text-slate-900 mb-1 flex items-center justify-between gap-2">
										<span class="truncate">{item.patient_name || "-"}</span>
										<SatusehatBadge sendToSatusehat={item.encounter?.send_to_satusehat} satusehatEncounterId={item.encounter?.satusehat_encounter_id} />
									</h4>
									<p
										class="text-xs text-slate-500 mb-4 flex items-center gap-1"
									>
										<span
											class="material-symbols-outlined text-[14px]"
											>medical_services</span
										>
										{item.doctor_name || "-"}
									</p>
									<div
										class="w-full bg-slate-100 h-1 rounded-full overflow-hidden"
									>
										<div
											class="h-full {item.encounter
												.status === 'On Hold'
												? 'bg-amber-400'
												: 'bg-primary'} w-[65%]"
										></div>
									</div>
								</div>
							{:else if colLower.includes("discharge") || colLower.includes("pulang") || colLower.includes("pemeriksaan")}
								<!-- Discharged Card -->
								<div
									class="bg-white p-4 rounded-lg border border-slate-200 shadow-sm opacity-90"
								>
									<div
										class="flex justify-between items-start mb-3"
									>
										<span
											class="px-2 py-0.5 bg-teal-100 text-teal-700 rounded text-[10px] font-bold uppercase"
											>Queue #{item.encounter
												.queue_number || "-"}</span
										>
										<span
											class="flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full"
										>
											Waiting Payment
										</span>
									</div>
									<h4 class="font-bold text-slate-900 mb-1 flex items-center justify-between gap-2">
										<span class="truncate">{item.patient_name || "-"}</span>
										<SatusehatBadge sendToSatusehat={item.encounter?.send_to_satusehat} satusehatEncounterId={item.encounter?.satusehat_encounter_id} />
									</h4>
									<p
										class="text-xs text-slate-500 mb-4 flex items-center gap-1"
									>
										<span
											class="material-symbols-outlined text-[14px]"
											>medical_services</span
										>
										{item.doctor_name || "-"}
									</p>
									<button
										class="w-full bg-accent text-white text-xs font-bold py-2 rounded shadow-sm hover:brightness-105 transition-all"
										on:click={() =>
											goto(
												`/kasir/payment?id=${item.encounter.id}`,
											)}
									>
										Process Billing
									</button>
								</div>
							{:else}
								<!-- Completed Card -->
								<div
									class="bg-slate-50/50 p-4 rounded-lg border border-dashed border-slate-200 opacity-60 grayscale-[0.5]"
								>
									<div
										class="flex justify-between items-start mb-3"
									>
										<span
											class="px-2 py-0.5 bg-slate-200 text-slate-500 rounded text-[10px] font-bold uppercase"
											>Queue #{item.encounter
												.queue_number || "-"}</span
										>
										<span
											class="material-symbols-outlined text-emerald-500 text-sm"
											>check_circle</span
										>
									</div>
									<h4 class="font-bold text-slate-900 mb-1 flex items-center justify-between gap-2">
										<span class="truncate">{item.patient_name || "-"}</span>
										<SatusehatBadge sendToSatusehat={item.encounter?.send_to_satusehat} satusehatEncounterId={item.encounter?.satusehat_encounter_id} />
									</h4>
									<p class="text-[10px] text-slate-400">
										Checkout at {formatTime(
											item.encounter.updated_at ||
												item.encounter.created_at,
										)}
									</p>
								</div>
							{/if}
						{:else}
							<div
								class="p-8 text-center text-sm text-slate-400 border-2 border-dashed border-slate-200 rounded-xl"
							>
								Tidak ada antrian
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<!-- Table View -->
		<div class="flex-1 flex flex-col min-h-0">
			<!-- Filters Bar -->
			<div
				class="bg-white p-4 rounded-t-xl border-x border-t border-slate-200 flex flex-wrap items-center gap-4 shrink-0"
			>
				<div class="flex items-center gap-2">
					<label
						class="text-xs font-semibold text-slate-500 uppercase tracking-wider"
						>Date:</label
					>
					<input
						type="date"
						class="text-sm py-1.5 px-3 border border-slate-200 rounded-md bg-slate-50 focus:ring-primary focus:border-primary outline-none"
						bind:value={filterDate}
						on:change={loadEncounters}
					/>
				</div>
				<div class="flex items-center gap-2">
					<RichSelect
						label=""
						placeholder="All Status"
						options={STATUS_OPTIONS}
						bind:value={tableStatusFilter}
						wrapperClass="min-w-[160px]"
					/>
				</div>
				<div class="ml-auto">
					<button
						class="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors"
					>
						<span class="material-symbols-outlined text-sm"
							>download</span
						>
						Export List
					</button>
				</div>
			</div>

			<!-- Table Content -->
			<div
				class="bg-white rounded-b-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col"
			>
				<div class="overflow-auto custom-scrollbar flex-1">
					<table class="w-full text-left text-sm whitespace-nowrap">
						<thead
							class="bg-slate-50 border-b border-slate-200 sticky top-0 z-10"
						>
							<tr>
								<th
									class="px-6 py-4 font-semibold text-slate-700 cursor-pointer hover:text-primary transition-colors select-none group"
									on:click={() => handleSort("queue")}
									><div class="flex items-center gap-1">
										Queue #<span
											class="material-symbols-outlined text-[14px] {sortKey ===
											'queue'
												? 'text-primary'
												: 'text-slate-300 opacity-0 group-hover:opacity-100'}"
											>{sortKey === "queue"
												? sortDesc
													? "arrow_downward"
													: "arrow_upward"
												: "unfold_more"}</span
										>
									</div></th
								>
								<th
									class="px-6 py-4 font-semibold text-slate-700 cursor-pointer hover:text-primary transition-colors select-none group"
									on:click={() => handleSort("patient")}
									><div class="flex items-center gap-1">
										Patient Name<span
											class="material-symbols-outlined text-[14px] {sortKey ===
											'patient'
												? 'text-primary'
												: 'text-slate-300 opacity-0 group-hover:opacity-100'}"
											>{sortKey === "patient"
												? sortDesc
													? "arrow_downward"
													: "arrow_upward"
												: "unfold_more"}</span
										>
									</div></th
								>
								<th
									class="px-6 py-4 font-semibold text-slate-700 cursor-pointer hover:text-primary transition-colors select-none group"
									on:click={() => handleSort("patient_id")}
									><div class="flex items-center gap-1">
										Patient ID<span
											class="material-symbols-outlined text-[14px] {sortKey ===
											'patient_id'
												? 'text-primary'
												: 'text-slate-300 opacity-0 group-hover:opacity-100'}"
											>{sortKey === "patient_id"
												? sortDesc
													? "arrow_downward"
													: "arrow_upward"
												: "unfold_more"}</span
										>
									</div></th
								>
								<th
									class="px-6 py-4 font-semibold text-slate-700 cursor-pointer hover:text-primary transition-colors select-none group"
									on:click={() => handleSort("doctor")}
									><div class="flex items-center gap-1">
										Doctor<span
											class="material-symbols-outlined text-[14px] {sortKey ===
											'doctor'
												? 'text-primary'
												: 'text-slate-300 opacity-0 group-hover:opacity-100'}"
											>{sortKey === "doctor"
												? sortDesc
													? "arrow_downward"
													: "arrow_upward"
												: "unfold_more"}</span
										>
									</div></th
								>
								<th
									class="px-6 py-4 font-semibold text-slate-700 cursor-pointer hover:text-primary transition-colors select-none group"
									on:click={() => handleSort("status")}
									><div class="flex items-center gap-1">
										Status<span
											class="material-symbols-outlined text-[14px] {sortKey ===
											'status'
												? 'text-primary'
												: 'text-slate-300 opacity-0 group-hover:opacity-100'}"
											>{sortKey === "status"
												? sortDesc
													? "arrow_downward"
													: "arrow_upward"
												: "unfold_more"}</span
										>
									</div></th
								>
								<th
									class="px-6 py-4 font-semibold text-slate-700 cursor-pointer hover:text-primary transition-colors select-none group"
									on:click={() => handleSort("time")}
									><div class="flex items-center gap-1">
										Arrived Time<span
											class="material-symbols-outlined text-[14px] {sortKey ===
											'time'
												? 'text-primary'
												: 'text-slate-300 opacity-0 group-hover:opacity-100'}"
											>{sortKey === "time"
												? sortDesc
													? "arrow_downward"
													: "arrow_upward"
												: "unfold_more"}</span
										>
									</div></th
								>
								<th
									class="px-6 py-4 font-semibold text-slate-700 cursor-pointer hover:text-primary transition-colors select-none group"
									on:click={() => handleSort("dur")}
									><div class="flex items-center gap-1">
										Duration<span
											class="material-symbols-outlined text-[14px] {sortKey ===
											'dur'
												? 'text-primary'
												: 'text-slate-300 opacity-0 group-hover:opacity-100'}"
											>{sortKey === "dur"
												? sortDesc
													? "arrow_downward"
													: "arrow_upward"
												: "unfold_more"}</span
										>
									</div></th
								>
								<th
									class="px-6 py-4 font-semibold text-slate-700 select-none"
									>Aksi</th
								>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-100">
							{#each sortedTableEncounters as row}
								{@const status = row.encounter?.status}
								<tr
									class="hover:bg-slate-50/50 transition-colors"
								>
									<td
										class="px-6 py-4 font-bold text-slate-900"
									>
										#{row.encounter?.queue_number || "-"}
									</td>
									<td
										class="px-6 py-4 font-medium max-w-[240px]"
										title={row.patient_name}
									>
										<div class="flex items-center gap-2">
											<span class="truncate">{row.patient_name || "-"}</span>
											<SatusehatBadge sendToSatusehat={row.encounter?.send_to_satusehat} satusehatEncounterId={row.encounter?.satusehat_encounter_id} />
										</div>
									</td>
									<td
										class="px-6 py-4 text-slate-500 font-mono text-xs"
									>
										{row.patient?.id || "-"}
									</td>
									<td class="px-6 py-4 text-slate-600">
										{row.doctor_name
											? `${row.doctor_name}`
											: "-"}
									</td>
									<td class="px-6 py-4">
										{#if status === "Planned" || status === "Arrived"}
											<span
												class="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[11px] font-bold uppercase tracking-wider"
												>Waiting</span
											>
										{:else if status === "In Progress"}
											<span
												class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[11px] font-bold uppercase tracking-wider"
												>In Progress</span
											>
										{:else if status === "On Hold"}
											<span
												class="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[11px] font-bold uppercase tracking-wider"
												>On Hold</span
											>
										{:else if status === "Discharged"}
											<span
												class="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-[11px] font-bold uppercase tracking-wider"
												>Discharged</span
											>
										{:else if status === "Completed"}
											<span
												class="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[11px] font-bold uppercase tracking-wider"
												>Completed</span
											>
										{:else}
											<span
												class="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[11px] font-bold uppercase tracking-wider"
												>{status || "-"}</span
											>
										{/if}
									</td>
									<td class="px-6 py-4 text-slate-500">
										{formatTime(row.encounter?.created_at)}
									</td>
									<td class="px-6 py-4 text-slate-500">
										{formatElapsedTime(
											row.encounter?.created_at,
										)}
									</td>
									<td class="px-6 py-4">
										{#if ["Planned", "Arrived"].includes(status)}
											<button
												class="text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-200 transition-colors flex items-center gap-1"
												on:click={() =>
													openCancelModal(row)}
											>
												<span
													class="material-symbols-outlined text-sm"
													>delete</span
												>
												Batalkan
											</button>
										{:else}
											<span
												class="text-xs text-slate-400 font-mono"
												>-</span
											>
										{/if}
									</td>
								</tr>
							{:else}
								<tr>
									<td
										colspan="8"
										class="px-6 py-8 text-center text-slate-400"
									>
										Tidak ada data appointment.
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
				<!-- Pagination Footer -->
				<div
					class="px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between shrink-0"
				>
					<p class="text-xs text-slate-500">
						Showing {filteredTableEncounters.length} appointments
					</p>
					<div class="flex items-center gap-2">
						<button
							class="size-8 flex items-center justify-center border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50"
							disabled
						>
							<span class="material-symbols-outlined text-sm"
								>chevron_left</span
							>
						</button>
						<button
							class="size-8 flex items-center justify-center bg-primary text-white rounded text-xs font-bold"
							>1</button
						>
						<button
							class="size-8 flex items-center justify-center border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-50"
							disabled
						>
							<span class="material-symbols-outlined text-sm"
								>chevron_right</span
							>
						</button>
					</div>
				</div>
			</div>
		</div>
	{/if}
</div>

{#if showCancelModal && selectedCancelEncounter}
	<div
		class="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
	>
		<div
			class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100"
		>
			<div class="flex items-center gap-3 text-rose-600 mb-3">
				<div
					class="size-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0"
				>
					<span class="material-symbols-outlined text-xl"
						>warning</span
					>
				</div>
				<div>
					<h3 class="font-bold text-slate-900 text-lg">
						Hapus Antrian
					</h3>
					<p class="text-xs text-slate-500">
						Konfirmasi pembatalan antrian pasien
					</p>
				</div>
			</div>

			<p
				class="text-sm text-slate-600 my-4 bg-slate-50 p-3 rounded-lg border border-slate-100"
			>
				Apakah Anda yakin ingin menghapus antrian untuk pasien
				<strong class="text-slate-900"
					>{selectedCancelEncounter.patient_name ||
						selectedCancelEncounter.patient?.nama_lengkap ||
						"Pasien"}</strong
				>
				(Queue #{selectedCancelEncounter.encounter?.queue_number ||
					"-"})?
			</p>

			<div class="flex justify-end gap-3 mt-6">
				<button
					class="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
					disabled={cancelling}
					on:click={() => {
						showCancelModal = false;
						selectedCancelEncounter = null;
					}}
				>
					Batal
				</button>
				<button
					class="px-4 py-2 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5 disabled:opacity-50"
					disabled={cancelling}
					on:click={confirmCancelQueue}
				>
					{#if cancelling}
						<span
							class="material-symbols-outlined text-sm animate-spin"
							>refresh</span
						>
						Memproses...
					{:else}
						<span class="material-symbols-outlined text-sm"
							>delete</span
						>
						Ya, Hapus Antrian
					{/if}
				</button>
			</div>
		</div>
	</div>
{/if}

<style>
	/* No styles needed, tailwind handles scrollbars mapped from layout */
</style>
