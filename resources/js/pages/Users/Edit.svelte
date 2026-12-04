<script lang="ts">
    import { Link, useForm } from '@inertiajs/svelte';
    import { untrack } from 'svelte';
    import { Save, X } from '@lucide/svelte';
    import Fields from '../../components/fields.svelte';
    import Nav from '../../components/nav.svelte';

    let { user, roles, current_role }: { user: { id: number; name: string; email: string }; roles: string[]; current_role: string | null } = $props();
    const form: any = useForm(untrack(() => ({ name: user.name, email: user.email, password: '', role: current_role ?? '' })));
    const fields = [
        { key: 'name', label: 'Name', type: 'text', autocomplete: 'name' },
        { key: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
        { key: 'password', label: 'Password (leave blank to keep current)', type: 'password', autocomplete: 'new-password' },
    ];
</script>

<svelte:head><title>Edit User</title></svelte:head>
<div class="min-h-screen bg-gray-50">
    <Nav />
    <main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div class="mb-6"><h1 class="text-3xl font-bold text-gray-900">Edit User</h1><Link href="/users" class="mt-2 inline-block text-indigo-600 hover:text-indigo-900">Back to Users</Link></div>
        <div class="overflow-hidden rounded-md bg-white p-6 shadow">
            <form onsubmit={(event) => { event.preventDefault(); form.put(`/users/${user.id}`); }}>
                <Fields {form} {fields} />
                <div class="mb-6"><label for="role" class="block text-sm font-medium text-gray-700">Role</label><select id="role" bind:value={form.role} class="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"><option value="">— No role —</option>{#each roles as role}<option value={role}>{role}</option>{/each}</select>{#if form.errors.role}<p class="mt-1 text-sm text-red-600">{form.errors.role}</p>{/if}</div>
                <div class="flex items-center justify-end space-x-4"><Link href="/users" class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"><X size={16} />Cancel</Link><button type="submit" disabled={form.processing} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"><Save size={16} />{form.processing ? 'Updating...' : 'Update User'}</button></div>
            </form>
        </div>
    </main>
</div>
