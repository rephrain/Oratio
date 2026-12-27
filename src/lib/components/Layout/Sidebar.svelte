<script>
	import { page } from "$app/stores";
	import { logout } from "$lib/stores/auth.js";
	import { isSidebarOpen, isMobileSidebarOpen } from "$lib/stores/layout.js";
	import ShiftTimer from "./ShiftTimer.svelte";

	export let user;
	export let role;

	const menuItems = {
		admin: [
			{ href: "/admin", icon: "📊", label: "Dashboard" },
			{ href: "/admin/users", icon: "👥", label: "Users" },
			{
				href: "/admin/doctor-shifts",
				icon: "🕐",
				label: "Doctor Shifts",
			},
			{ href: "/admin/patients", icon: "🏥", label: "Patients" },
			{ href: "/admin/encounters", icon: "📋", label: "Encounters" },
			{ href: "/admin/terminology", icon: "📖", label: "Terminology" },
			{ href: "/admin/items", icon: "💊", label: "Items" },
			{ href: "/admin/payments", icon: "💳", label: "Payments" },
			{ href: "/admin/import", icon: "📤", label: "CSV Import" },
		],
		kasir: [
			{ href: "/kasir", icon: "📋", label: "Antrian" },
			{ href: "/kasir/patients", icon: "🏥", label: "Data Pasien" },
			{ href: "/kasir/new-patient", icon: "➕", label: "Pasien Baru" },
			{
				href: "/kasir/existing-patient",
				icon: "🔍",
				label: "Pasien Lama",
			},
			{ href: "/kasir/payment", icon: "💳", label: "Pembayaran" },
			{ href: "/kasir/payments", icon: "📚", label: "Riwayat Pembayaran" },
		],
		dokter: [
			{ href: "/dokter", icon: "📋", label: "Dashboard" },
			{ href: "/dokter/analytics", icon: "📊", label: "Analytics" },
			{ href: "/dokter/history", icon: "🕒", label: "History" },
		],
		suster: [
			{ href: "/suster", icon: "📋", label: "Dashboard" },
			{ href: "/suster/history", icon: "🕒", label: "History" },
			{ href: "/suster/patients", icon: "🏥", label: "Data Pasien" },
		],
	};

	$: items = menuItems[role] || [];
	$: currentPath = $page.url.pathname;
</script>

{#if role === "kasir"}
	<aside
		class="bg-forest flex flex-col h-full text-white shrink-0 shadow-lg z-50 lg:z-20 font-display transition-all duration-300 fixed inset-y-0 left-0 lg:static w-64 {$isSidebarOpen ? 'lg:w-64' : 'lg:w-20'} {$isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}"
	>
		<!-- Toggle Button -->
		<button
			class="hidden lg:flex absolute -right-3 top-8 bg-white text-forest rounded-full shadow-md border border-slate-200 size-6 items-center justify-center hover:bg-slate-50 transition-colors z-50 focus:outline-none focus:ring-2 focus:ring-primary"
			on:click={() => ($isSidebarOpen = !$isSidebarOpen)}
			title="Toggle Sidebar"
		>
			<span class="material-symbols-outlined text-[16px]">
				{$isSidebarOpen ? 'menu_open' : 'menu'}
			</span>
		</button>
		<div class="p-6 flex items-center gap-3 { $isSidebarOpen ? '' : 'justify-center p-4' }">
			<div
				class="size-10 bg-primary rounded-lg flex items-center justify-center shrink-0"
			>
				<span class="material-symbols-outlined text-white"
					>dentistry</span
				>
			</div>
			{#if $isSidebarOpen}
			<div class="overflow-hidden whitespace-nowrap">
				<h1 class="font-bold text-lg leading-none">Oratio Clinic</h1>
				<p
					class="text-[10px] text-primary uppercase tracking-widest mt-1 text-emerald-400"
				>
					Kasir Access
				</p>
			</div>
			{/if}
		</div>
		<nav class="flex-1 px-4 mt-4 { $isSidebarOpen ? '' : '!px-2' } overflow-y-auto custom-scrollbar overflow-x-hidden pb-4">
			<!-- MAIN -->
			<div class="space-y-1">
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3' } {currentPath ===
					'/kasir'
						? 'bg-primary/20 border-l-4 border-primary !text-emerald-400 hover:!text-emerald-300'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/kasir"
					title="Dashboard"
				>
					<span
						class="material-symbols-outlined {currentPath === '/kasir'
							? ''
							: 'opacity-70'}">dashboard</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Dashboard</span>
					{/if}
				</a>
			</div>

			<!-- REGISTRASI PASIEN -->
			{#if $isSidebarOpen}
				<div class="px-4 mt-6 mb-2 text-[10px] font-bold text-white/40 uppercase tracking-widest whitespace-nowrap">
					Registrasi Pasien
				</div>
			{:else}
				<div class="my-4 border-t border-white/10 mx-3"></div>
			{/if}
			<div class="space-y-1">
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath ===
					'/kasir/new-patient'
						? 'bg-primary/20 border-l-4 border-primary !text-emerald-400 hover:!text-emerald-300'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/kasir/new-patient"
					title="Pasien Baru"
				>
					<span
						class="material-symbols-outlined {currentPath ===
						'/kasir/new-patient'
							? ''
							: 'opacity-70'} !text-[20px]">person_add</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Pasien Baru</span>
					{/if}
				</a>
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath ===
					'/kasir/existing-patient'
						? 'bg-primary/20 border-l-4 border-primary !text-emerald-400 hover:!text-emerald-300'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/kasir/existing-patient"
					title="Pasien Lama"
				>
					<span
						class="material-symbols-outlined {currentPath ===
						'/kasir/existing-patient'
							? ''
							: 'opacity-70'} !text-[20px]">group</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Pasien Lama</span>
					{/if}
				</a>
			</div>

			<!-- TRANSAKSI PEMBAYARAN -->
			{#if $isSidebarOpen}
				<div class="px-4 mt-6 mb-2 text-[10px] font-bold text-white/40 uppercase tracking-widest whitespace-nowrap">
					Transaksi Pembayaran
				</div>
			{:else}
				<div class="my-4 border-t border-white/10 mx-3"></div>
			{/if}
			<div class="space-y-1">
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath ===
					'/kasir/payment'
						? 'bg-primary/20 border-l-4 border-primary !text-emerald-400 hover:!text-emerald-300'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/kasir/payment"
					title="Pembayaran"
				>
					<span
						class="material-symbols-outlined {currentPath ===
						'/kasir/payment'
							? ''
							: 'opacity-70'} !text-[20px]">payments</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Pembayaran</span>
					{/if}
				</a>
			</div>

			<!-- DATABASE & RIWAYAT -->
			{#if $isSidebarOpen}
				<div class="px-4 mt-6 mb-2 text-[10px] font-bold text-white/40 uppercase tracking-widest whitespace-nowrap">
					Database & Riwayat
				</div>
			{:else}
				<div class="my-4 border-t border-white/10 mx-3"></div>
			{/if}
			<div class="space-y-1">
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath.startsWith('/kasir/patients')
						? 'bg-primary/20 border-l-4 border-primary !text-emerald-400 hover:!text-emerald-300'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/kasir/patients"
					title="Data Pasien"
				>
					<span
						class="material-symbols-outlined {currentPath.startsWith('/kasir/patients')
							? ''
							: 'opacity-70'} !text-[20px]">database</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Data Pasien</span>
					{/if}
				</a>
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath.startsWith('/kasir/payments')
						? 'bg-primary/20 border-l-4 border-primary !text-emerald-400 hover:!text-emerald-300'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/kasir/payments"
					title="Riwayat Pembayaran"
				>
					<span
						class="material-symbols-outlined {currentPath.startsWith('/kasir/payments')
							? ''
							: 'opacity-70'} !text-[20px]">receipt_long</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Riwayat Pembayaran</span>
					{/if}
				</a>
			</div>
		</nav>
		<div class="mt-auto p-4 border-t border-white/10">
			<ShiftTimer />
		</div>
	</aside>
{:else if role === "dokter"}
	<aside
		class="sidebar bg-[#1E3A5F] flex flex-col text-white shadow-lg font-display"
		class:open={$isMobileSidebarOpen}
	>
		<!-- Toggle Button -->
		<button
			class="hidden lg:flex absolute -right-3 top-8 bg-white text-[#1E3A5F] rounded-full shadow-md border border-slate-200 size-6 items-center justify-center hover:bg-slate-50 transition-colors z-50 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
			on:click={() => ($isSidebarOpen = !$isSidebarOpen)}
			title="Toggle Sidebar"
		>
			<span class="material-symbols-outlined text-[16px]">
				{$isSidebarOpen ? 'menu_open' : 'menu'}
			</span>
		</button>
		<div class="p-6 flex items-center gap-3 { $isSidebarOpen ? '' : 'justify-center p-4' }">
			<div
				class="size-10 bg-[#3B82F6] rounded-lg flex items-center justify-center shrink-0"
			>
				<span class="material-symbols-outlined text-white"
					>medical_services</span
				>
			</div>
			{#if $isSidebarOpen}
			<div class="overflow-hidden whitespace-nowrap">
				<h1 class="font-bold text-lg leading-none">Oratio Clinic</h1>
				<p
					class="text-[10px] text-[#38BDF8] uppercase tracking-widest mt-1"
				>
					Dokter Access
				</p>
			</div>
			{/if}
		</div>
		<nav class="flex-1 px-4 space-y-2 mt-4 { $isSidebarOpen ? '' : '!px-2' }">
			<a
				class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3' } {currentPath === '/dokter'
					? 'bg-[#3B82F6]/20 border-l-4 border-[#3B82F6] !text-[#38BDF8] hover:!text-[#E0F2FE]'
					: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
				href="/dokter"
				title="Dashboard"
			>
				<span
					class="material-symbols-outlined {currentPath === '/dokter'
						? ''
						: 'opacity-70'}">dashboard</span
				>
				{#if $isSidebarOpen}
				<span class="font-medium text-sm whitespace-nowrap">Dashboard</span>
				{/if}
			</a>
			<a
				class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3' } {currentPath.startsWith('/dokter/analytics')
					? 'bg-[#3B82F6]/20 border-l-4 border-[#3B82F6] !text-[#38BDF8] hover:!text-[#E0F2FE]'
					: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
				href="/dokter/analytics"
				title="Analytics"
			>
				<span
					class="material-symbols-outlined {currentPath.startsWith('/dokter/analytics')
						? ''
						: 'opacity-70'}">analytics</span
				>
				{#if $isSidebarOpen}
				<span class="font-medium text-sm whitespace-nowrap">Analytics</span>
				{/if}
			</a>
			<a
				class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3' } {currentPath.startsWith('/dokter/history')
					? 'bg-[#3B82F6]/20 border-l-4 border-[#3B82F6] !text-[#38BDF8] hover:!text-[#E0F2FE]'
					: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
				href="/dokter/history"
				title="History"
			>
				<span
					class="material-symbols-outlined {currentPath.startsWith('/dokter/history')
						? ''
						: 'opacity-70'}">history</span
				>
				{#if $isSidebarOpen}
				<span class="font-medium text-sm whitespace-nowrap">History</span>
				{/if}
			</a>
		</nav>
		<div class="mt-auto p-4 border-t border-white/10">
			<ShiftTimer />
		</div>
	</aside>
{:else if role === "suster"}
	<aside
		class="sidebar bg-[#4C1D2F] flex flex-col text-white shadow-lg font-display"
		class:open={$isMobileSidebarOpen}
	>
		<!-- Toggle Button -->
		<button
			class="hidden lg:flex absolute -right-3 top-8 bg-white text-[#4C1D2F] rounded-full shadow-md border border-slate-200 size-6 items-center justify-center hover:bg-slate-50 transition-colors z-50 focus:outline-none focus:ring-2 focus:ring-[#E11D48]"
			on:click={() => ($isSidebarOpen = !$isSidebarOpen)}
			title="Toggle Sidebar"
		>
			<span class="material-symbols-outlined text-[16px]">
				{$isSidebarOpen ? 'menu_open' : 'menu'}
			</span>
		</button>
		<div class="p-6 flex items-center gap-3 { $isSidebarOpen ? '' : 'justify-center p-4' }">
			<div
				class="size-10 bg-[#E11D48] rounded-lg flex items-center justify-center shrink-0"
			>
				<span class="material-symbols-outlined text-white"
					>health_and_safety</span
				>
			</div>
			{#if $isSidebarOpen}
			<div class="overflow-hidden whitespace-nowrap">
				<h1 class="font-bold text-lg leading-none">Oratio Clinic</h1>
				<p
					class="text-[10px] text-[#FB7185] uppercase tracking-widest mt-1"
				>
					Suster Access
				</p>
			</div>
			{/if}
		</div>
		<nav class="flex-1 px-4 mt-4 { $isSidebarOpen ? '' : '!px-2' } overflow-y-auto custom-scrollbar overflow-x-hidden pb-4">
			<!-- DASHBOARD & RIWAYAT -->
			<div class="space-y-1">
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath === '/suster'
						? 'bg-[#E11D48]/20 border-l-4 border-[#E11D48] !text-[#FB7185] hover:!text-[#FFE4E6]'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/suster"
					title="Dashboard"
				>
					<span
						class="material-symbols-outlined {currentPath === '/suster'
							? ''
							: 'opacity-70'} !text-[20px]">dashboard</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Dashboard</span>
					{/if}
				</a>
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath.startsWith('/suster/history')
						? 'bg-[#E11D48]/20 border-l-4 border-[#E11D48] !text-[#FB7185] hover:!text-[#FFE4E6]'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/suster/history"
					title="History"
				>
					<span
						class="material-symbols-outlined {currentPath.startsWith('/suster/history')
							? ''
							: 'opacity-70'} !text-[20px]">history</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">History</span>
					{/if}
				</a>
			</div>

			<!-- DATA PASIEN -->
			{#if $isSidebarOpen}
				<div class="px-4 mt-6 mb-2 text-[10px] font-bold text-white/40 uppercase tracking-widest whitespace-nowrap">
					Data Pasien
				</div>
			{:else}
				<div class="my-4 border-t border-white/10 mx-3"></div>
			{/if}
			<div class="space-y-1">
				<a
					class="flex items-center { $isSidebarOpen ? 'gap-3 px-4 py-2.5' : 'justify-center p-3' } {currentPath.startsWith('/suster/patients')
						? 'bg-[#E11D48]/20 border-l-4 border-[#E11D48] !text-[#FB7185] hover:!text-[#FFE4E6]'
						: 'hover:bg-white/10 !text-white/70 hover:!text-white'} rounded-lg transition-colors"
					href="/suster/patients"
					title="Data Pasien"
				>
					<span
						class="material-symbols-outlined {currentPath.startsWith('/suster/patients')
							? ''
							: 'opacity-70'} !text-[20px]">patient_list</span
					>
					{#if $isSidebarOpen}
					<span class="font-medium text-sm whitespace-nowrap">Data Pasien</span>
					{/if}
				</a>
			</div>
		</nav>
		<div class="mt-auto p-4 border-t border-white/10">
			<ShiftTimer />
		</div>
	</aside>
{:else}
	<aside class="sidebar" class:open={$isMobileSidebarOpen}>
		<!-- Toggle Button -->
		<button
			class="sidebar-toggle-btn hidden lg:flex absolute -right-3 top-8 bg-white text-gray-700 rounded-full shadow-md border border-gray-200 size-6 items-center justify-center hover:bg-gray-50 transition-colors z-50 focus:outline-none focus:ring-2 focus:ring-primary"
			style="width: 24px; height: 24px; top: 32px; right: -12px; cursor: pointer;"
			on:click={() => ($isSidebarOpen = !$isSidebarOpen)}
			title="Toggle Sidebar"
		>
			<span class="material-symbols-outlined" style="font-size: 16px;">
				{$isSidebarOpen ? 'menu_open' : 'menu'}
			</span>
		</button>
		
		<div class="sidebar-header">
			<img
				src="/logo.png"
				alt="Klinik Utama Oratio"
				style="
					max-width: 100%;
					height: 52px;
					width: auto;
					object-fit: contain;
				"
			/>
		</div>

		<nav class="sidebar-nav">
			<div class="sidebar-section">Menu</div>
			{#each items as item}
				<a
					href={item.href}
					class="sidebar-link"
					class:active={currentPath === item.href ||
						(item.href !== "/" + role &&
							currentPath.startsWith(item.href))}
					title={item.label}
				>
					<span class="icon">{item.icon}</span>
					<span class="sidebar-link-text">{item.label}</span>
				</a>
			{/each}
		</nav>
	</aside>
{/if}
