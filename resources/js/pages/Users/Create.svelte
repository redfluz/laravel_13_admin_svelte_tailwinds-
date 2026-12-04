<script lang="ts">
    import { Link, useForm } from '@inertiajs/svelte';
    import { UserPlus, X } from '@lucide/svelte';
    import Fields from '../../components/fields.svelte';
    import Nav from '../../components/nav.svelte';

    let { roles }: { roles: string[] } = $props();
    const form: any = useForm({ name: '', email: '', password: '', role: '' });
    const fields = [
        { key: 'name', label: 'Name', type: 'text', autocomplete: 'name' },
        { key: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
        { key: 'password', label: 'Password', type: 'password', autocomplete: 'new-password' },
    ];
</script>

<svelte:head><title>Create User</title></svelte:head>
<div class="min-h-screen bg-gray-50">
    <Nav />
    <main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div class="mb-6"><h1 class="text-3xl font-bold text-gray-900">Create User</h1><Link href="/users" class="mt-2 inline-block text-indigo-600 hover:text-indigo-900">Back to Users</Link></div>
        <div class="overflow-hidden rounded-md bg-white p-6 shadow">
            <form onsubmit={(event) => { event.preventDefault(); form.post('/users'); }}>
                <Fields {form} {fields} />
                <div class="mb-6">
                    <label for="role" class="block text-sm font-medium text-gray-700">Role</label>
                    <select id="role" bind:value={form.role} class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"><option value="">— No role —</option>{#each roles as role}<option value={role}>{role}</option>{/each}</select>
                    {#if form.errors.role}<p class="mt-1 text-sm text-red-600">{form.errors.role}</p>{/if}
                </div>
                <div class="flex items-center justify-end space-x-4"><Link href="/users" class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"><X size={16} />Cancel</Link><button type="submit" disabled={form.processing} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"><UserPlus size={16} />{form.processing ? 'Creating...' : 'Create User'}</button></div>
            </form>
        </div>
    </main>
</div>
