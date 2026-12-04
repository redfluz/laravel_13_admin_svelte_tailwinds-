<script lang="ts">
    import { Link, useForm } from '@inertiajs/svelte';
    import { ArrowLeft, Save } from '@lucide/svelte';
    import Nav from '../../components/nav.svelte';
    const form = useForm({ name: '' });
</script>

<svelte:head><title>Add role</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold text-gray-900">Add role</h1><p class="mt-1 text-sm text-gray-500">After creating a role, configure what pages it can access on Page Permissions.</p>
    <form class="mt-6 space-y-6 rounded-lg bg-white p-6 shadow" onsubmit={(event) => { event.preventDefault(); form.post('/roles'); }}>
        <div><label for="name" class="block text-sm font-medium text-gray-700">Role name</label><input id="name" bind:value={form.name} placeholder="blog-editor" class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-red-500 focus:ring-red-500" />{#if form.errors.name}<p class="mt-1 text-sm text-red-600">{form.errors.name}</p>{/if}</div>
        <div class="flex items-center gap-3 pt-2"><button type="submit" disabled={form.processing} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700 disabled:opacity-25"><Save size={16} />Create role</button><Link href="/roles" class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gray-700 hover:bg-gray-50"><ArrowLeft size={16} />Cancel</Link></div>
    </form>
</main></div>
