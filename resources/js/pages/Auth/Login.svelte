<script lang="ts">
    import { useForm } from '@inertiajs/svelte';
    import { Eye, EyeOff, Lock, LogIn, Mail } from '@lucide/svelte';

    const form = useForm({ email: '', password: '', remember: false });
    let showPassword = $state(false);
</script>

<svelte:head><title>Sign in</title></svelte:head>
<div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
    <div class="w-full max-w-md">
        <div class="mb-8 text-center"><h1 class="text-2xl font-bold text-gray-900">Redflux</h1><p class="mt-1 text-sm text-gray-500">Sign in to manage users</p></div>
        <div class="rounded-lg bg-white p-6 shadow">
            <form class="space-y-4" onsubmit={(event) => { event.preventDefault(); form.post('/login'); }}>
                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
                    <div class="relative mt-1"><Mail size={16} class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" /><input id="email" bind:value={form.email} type="email" autocomplete="username" class="block w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500" class:border-red-500={!!form.errors.email} /></div>
                    {#if form.errors.email}<p class="mt-1 text-sm text-red-600">{form.errors.email}</p>{/if}
                </div>
                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
                    <div class="relative mt-1">
                        <Lock size={16} class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                        <input id="password" bind:value={form.password} type={showPassword ? 'text' : 'password'} autocomplete="current-password" class="block w-full rounded-md border border-gray-300 py-2 pl-9 pr-10 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500" class:border-red-500={!!form.errors.password} />
                        <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none" onclick={() => (showPassword = !showPassword)}>
                            {#if showPassword}<EyeOff size={16} aria-hidden="true" />{:else}<Eye size={16} aria-hidden="true" />{/if}
                        </button>
                    </div>
                    {#if form.errors.password}<p class="mt-1 text-sm text-red-600">{form.errors.password}</p>{/if}
                </div>
                <label class="mb-6 flex items-center gap-2 text-sm text-gray-700"><input bind:checked={form.remember} type="checkbox" class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />Remember me</label>
                <button type="submit" disabled={form.processing} class="inline-flex w-full items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50"><LogIn size={16} aria-hidden="true" />{form.processing ? 'Signing in...' : 'Sign in'}</button>
            </form>
        </div>
        <p class="mt-6 text-center text-xs text-gray-500">Seeded accounts: admin@, manager@ and viewer@example.com with the password <span class="font-medium text-gray-700">password</span></p>
    </div>
</div>
