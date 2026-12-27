<script>
	export let sendToSatusehat = false;
	export let satusehatEncounterId = null;
	export let compact = false;
</script>

{#if sendToSatusehat}
	<span
		class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap border {satusehatEncounterId
			? 'bg-emerald-50 text-emerald-700 border-emerald-200'
			: 'bg-teal-50 text-teal-700 border-teal-200'}"
		title={satusehatEncounterId
			? 'Dicentang Kirim ke SATUSEHAT (Sudah Terkirim)'
			: 'Dicentang Kirim ke SATUSEHAT'}
	>
		<span class="material-symbols-outlined text-[12px]">
			{satusehatEncounterId ? 'cloud_done' : 'cloud_upload'}
		</span>
		{#if !compact}
			SATUSEHAT
		{/if}
	</span>
{/if}
