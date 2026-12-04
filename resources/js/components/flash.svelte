<script lang="ts">
    import { AlertCircle, CheckCircle } from '@lucide/svelte';

    let { status = null, error = null }: { status?: string | null; error?: string | null } = $props();
</script>

{#if status}
    <div class="mb-4 flex items-center gap-2 rounded border border-green-400 bg-green-100 px-4 py-3 text-green-700">
        <CheckCircle size={16} aria-hidden="true" />
        {status}
    </div>
{/if}
{#if error}
    <div class="mb-4 flex items-center gap-2 rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700">
        <AlertCircle size={16} aria-hidden="true" />
        {error}
    </div>
{/if}
