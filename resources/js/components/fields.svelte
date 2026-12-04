<script lang="ts">
    import { Eye, EyeOff } from '@lucide/svelte';
    import type { HTMLInputAttributes } from 'svelte/elements';

    interface Field {
        key: string;
        label: string;
        type?: string;
        placeholder?: string;
        autocomplete?: string;
        hint?: string;
        width?: string;
    }

    let { form, fields }: { form: any; fields: Field[] } = $props();

    let visiblePasswords = $state<Record<string, boolean>>({});
    const togglePassword = (key: string) => {
        visiblePasswords[key] = !visiblePasswords[key];
    };
</script>

{#each fields as field (field.key)}
    {@const fieldError = form.errors[field.key]}
    <div class="mb-4">
        <label for={field.key} class="block text-sm font-medium text-gray-700">{field.label}</label>
        <div class="relative">
            <input
                id={field.key}
                type={field.type === 'password' && visiblePasswords[field.key] ? 'text' : (field.type ?? 'text')}
                placeholder={field.placeholder}
                autocomplete={field.autocomplete as HTMLInputAttributes['autocomplete']}
                class="mt-1 block w-full rounded-md border px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                class:border-red-500={!!fieldError}
                class:border-gray-300={!fieldError}
                class:font-mono={field.key === 'route_path' || field.key === 'icon'}
                class:pr-10={field.type === 'password'}
                style:width={field.width}
                bind:value={form[field.key]}
            />
            {#if field.type === 'password'}
                <button
                    type="button"
                    aria-label={visiblePasswords[field.key] ? 'Hide password' : 'Show password'}
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                    onclick={() => togglePassword(field.key)}
                >
                    {#if visiblePasswords[field.key]}<EyeOff size={16} aria-hidden="true" />{:else}<Eye size={16} aria-hidden="true" />{/if}
                </button>
            {/if}
        </div>
        {#if field.hint}<p class="mt-1 text-xs text-gray-500">{field.hint}</p>{/if}
        {#if fieldError}<p class="mt-1 text-sm text-red-600">{fieldError}</p>{/if}
    </div>
{/each}
