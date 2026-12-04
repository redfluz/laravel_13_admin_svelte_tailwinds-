<script lang="ts">
    import { Link, router, useForm } from '@inertiajs/svelte';
    import { untrack } from 'svelte';
    import { ArrowLeft, Ban, Save, Trash2 } from '@lucide/svelte';
    import { confirmDialog } from '../../components/confirmDialog';
    import Flash from '../../components/flash.svelte';
    import Nav from '../../components/nav.svelte';

    let { role, locked, status = null, error = null }: { role: { id: number; name: string }; locked: boolean; status?: string | null; error?: string | null } = $props();
    const form = useForm(untrack(() => ({ name: role.name })));
    const remove = async () => {
        if (await confirmDialog({ title: 'Delete this role?', text: `${form.name} will be removed and users with this role will lose access.`, confirmLabel: 'Delete' })) router.delete(`/roles/${role.id}`);
    };
</script>

<svelte:head><title>Edit {role.name}</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold text-gray-900">Edit {role.name}</h1><p class="mt-1 text-sm text-gray-500">Change permissions for this role on the Page Permissions page.</p><div class="mt-6"><Flash {status} {error} /></div>
    <form class="mt-6 space-y-6 rounded-lg bg-white p-6 shadow" onsubmit={(event) => { event.preventDefault(); form.put(`/roles/${role.id}`); }}>
        <div><label for="name" class="block text-sm font-medium text-gray-700">Role name</label><input id="name" bind:value={form.name} class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-red-500 focus:ring-red-500" />{#if form.errors.name}<p class="mt-1 text-sm text-red-600">{form.errors.name}</p>{/if}</div>
        <div class="flex flex-wrap items-center gap-3 pt-2"><button type="submit" disabled={form.processing} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700 disabled:opacity-25"><Save size={16} />Save</button>{#if locked}<span class="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-gray-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-gray-500"><Ban size={14} />Cannot delete</span>{:else}<button type="button" class="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700" onclick={remove}><Trash2 size={14} />Delete</button>{/if}<Link href="/roles" class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gray-700 hover:bg-gray-50"><ArrowLeft size={16} />Back</Link></div>
    </form>
</main></div>
