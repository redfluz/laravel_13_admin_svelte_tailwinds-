<script lang="ts">
    import { useForm } from '@inertiajs/svelte';
    import { untrack } from 'svelte';
    import { Eye, EyeOff, Save } from '@lucide/svelte';
    import Flash from '../../components/flash.svelte';
    import Nav from '../../components/nav.svelte';

    let { user, status = null, error = null }: { user: { name: string; email: string }; status?: string | null; error?: string | null } = $props();
    const emailForm = useForm(untrack(() => ({ email: user.email, current_password: '' })));
    const passwordForm = useForm({ current_password: '', password: '', password_confirmation: '' });
    const inputClass = 'mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm';
    const passwordInputClass = `${inputClass} pr-10`;
    let showEmailCurrentPassword = $state(false);
    let showCurrentPassword = $state(false);
    let showNewPassword = $state(false);
    let showPasswordConfirmation = $state(false);
    let newPasswordTooShort = $derived(passwordForm.password.length > 0 && passwordForm.password.length < 8);
    let newPasswordSameAsCurrent = $derived(passwordForm.password.length > 0 && passwordForm.password === passwordForm.current_password);
    let passwordsDoNotMatch = $derived(passwordForm.password_confirmation.length > 0 && passwordForm.password_confirmation !== passwordForm.password);
    let passwordFormInvalid = $derived(newPasswordTooShort || newPasswordSameAsCurrent || passwordsDoNotMatch);
</script>

<svelte:head><title>Profile</title></svelte:head>
<div class="min-h-screen bg-gray-50">
    <Nav />
    <main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 class="mb-6 text-3xl font-bold text-gray-900">Profile</h1>
        <Flash {status} {error} />
        <div class="grid gap-6 lg:grid-cols-2">
            <section class="rounded-lg bg-white p-6 shadow">
                <h2 class="text-lg font-semibold text-gray-900">Email address</h2><p class="mt-1 text-sm text-gray-500">Update the email address used to sign in.</p>
                <form class="mt-5 space-y-4" onsubmit={(event) => { event.preventDefault(); emailForm.patch('/profile/email', { onSuccess: () => emailForm.reset('current_password') }); }}>
                    <div><label for="email" class="block text-sm font-medium text-gray-700">Email</label><input id="email" bind:value={emailForm.email} type="email" autocomplete="email" class={inputClass} />{#if emailForm.errors.email}<p class="mt-1 text-sm text-red-600">{emailForm.errors.email}</p>{/if}</div>
                    <div>
                        <label for="email_current_password" class="block text-sm font-medium text-gray-700">Current password</label>
                        <div class="relative">
                            <input id="email_current_password" bind:value={emailForm.current_password} type={showEmailCurrentPassword ? 'text' : 'password'} autocomplete="current-password" class={passwordInputClass} />
                            <button type="button" aria-label={showEmailCurrentPassword ? 'Hide password' : 'Show password'} class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none" onclick={() => (showEmailCurrentPassword = !showEmailCurrentPassword)}>
                                {#if showEmailCurrentPassword}<EyeOff size={16} aria-hidden="true" />{:else}<Eye size={16} aria-hidden="true" />{/if}
                            </button>
                        </div>
                        {#if emailForm.errors.current_password}<p class="mt-1 text-sm text-red-600">{emailForm.errors.current_password}</p>{/if}
                    </div>
                    <button type="submit" disabled={emailForm.processing} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"><Save size={16} />Save email</button>
                </form>
            </section>
            <section class="rounded-lg bg-white p-6 shadow">
                <h2 class="text-lg font-semibold text-gray-900">Change password</h2>
                <p class="mt-1 text-sm text-gray-500">Confirm your current password first, then choose a new one.</p>
                <form class="mt-5 space-y-4" onsubmit={(event) => { event.preventDefault(); passwordForm.patch('/profile/password', { onSuccess: () => passwordForm.reset() }); }}>
                    <div>
                        <label for="password_current_password" class="block text-sm font-medium text-gray-700">Current password</label>
                        <div class="relative">
                            <input id="password_current_password" bind:value={passwordForm.current_password} type={showCurrentPassword ? 'text' : 'password'} autocomplete="current-password" class={passwordInputClass} />
                            <button type="button" aria-label={showCurrentPassword ? 'Hide password' : 'Show password'} class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none" onclick={() => (showCurrentPassword = !showCurrentPassword)}>
                                {#if showCurrentPassword}<EyeOff size={16} aria-hidden="true" />{:else}<Eye size={16} aria-hidden="true" />{/if}
                            </button>
                        </div>
                        <p class="mt-1 text-xs text-gray-500">Enter the password you use to sign in today.</p>
                        {#if passwordForm.errors.current_password}<p class="mt-1 text-sm text-red-600">{passwordForm.errors.current_password}</p>{/if}
                    </div>

                    <div class="border-t border-gray-200 pt-4">
                        <h3 class="text-sm font-semibold text-gray-900">New password</h3>
                        <p class="mt-1 text-xs text-gray-500">Use at least 8 characters and choose something different from your current password.</p>

                        <div class="mt-4">
                            <label for="password" class="block text-sm font-medium text-gray-700">New password</label>
                            <div class="relative">
                                <input id="password" bind:value={passwordForm.password} type={showNewPassword ? 'text' : 'password'} autocomplete="new-password" class={passwordInputClass} />
                                <button type="button" aria-label={showNewPassword ? 'Hide password' : 'Show password'} class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none" onclick={() => (showNewPassword = !showNewPassword)}>
                                    {#if showNewPassword}<EyeOff size={16} aria-hidden="true" />{:else}<Eye size={16} aria-hidden="true" />{/if}
                                </button>
                            </div>
                            {#if newPasswordTooShort}<p class="mt-1 text-sm text-red-600">New password must be at least 8 characters.</p>{:else if newPasswordSameAsCurrent}<p class="mt-1 text-sm text-red-600">New password must be different from your current password.</p>{:else if passwordForm.errors.password}<p class="mt-1 text-sm text-red-600">{passwordForm.errors.password}</p>{/if}
                        </div>

                        <div class="mt-4">
                            <label for="password_confirmation" class="block text-sm font-medium text-gray-700">Confirm new password</label>
                            <div class="relative">
                                <input id="password_confirmation" bind:value={passwordForm.password_confirmation} type={showPasswordConfirmation ? 'text' : 'password'} autocomplete="new-password" class={passwordInputClass} />
                                <button type="button" aria-label={showPasswordConfirmation ? 'Hide password' : 'Show password'} class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none" onclick={() => (showPasswordConfirmation = !showPasswordConfirmation)}>
                                    {#if showPasswordConfirmation}<EyeOff size={16} aria-hidden="true" />{:else}<Eye size={16} aria-hidden="true" />{/if}
                                </button>
                            </div>
                            {#if passwordsDoNotMatch}<p class="mt-1 text-sm text-red-600">Passwords do not match.</p>{/if}
                        </div>
                    </div>

                    <button type="submit" disabled={passwordForm.processing || passwordFormInvalid} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"><Save size={16} />Update password</button>
                </form>
            </section>
        </div>
    </main>
</div>
