<script lang="ts">
    import { Activity as ActivityIcon } from '@lucide/svelte';
    import Nav from '../../components/nav.svelte';
    interface ActivityRecord {
        id: number; log_name: string | null; description: string; subject_type: string | null; subject_id: string | null;
        causer_id: string | null; event: string | null;
        attribute_changes: Record<string, { old: unknown; new: unknown }> | null; created_at: string;
    }
    let { activities, causers }: { activities: ActivityRecord[]; causers: Record<string, string> } = $props();
    const eventStyles: Record<string, string> = {
        created: 'bg-green-100 text-green-700', updated: 'bg-amber-100 text-amber-700',
        deleted: 'bg-red-100 text-red-700', exported: 'bg-indigo-100 text-indigo-700',
        login: 'bg-blue-100 text-blue-700', logout: 'bg-gray-100 text-gray-600',
        failed: 'bg-red-100 text-red-700', permissions: 'bg-purple-100 text-purple-700',
    };
    const subjectLabel = (type: string | null, id: string | null) => type && id ? `${type.split('\\').pop()} #${id}` : '';
</script>

<svelte:head><title>Activity</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6"><h1 class="text-3xl font-bold text-gray-900">Activity</h1><p class="mt-1 text-sm text-gray-500">The 100 most recent recorded actions</p></div>
    <div class="overflow-hidden rounded-md bg-white shadow"><ul class="divide-y divide-gray-200">
        {#each activities as item (item.id)}<li class="px-6 py-4"><div class="flex items-start justify-between gap-4"><div class="min-w-0"><div class="flex flex-wrap items-center gap-2"><ActivityIcon size={15} class="text-gray-400" /><p class="text-sm font-medium text-gray-900">{item.description}</p>{#if item.event}<span class="rounded-full px-2 py-0.5 text-xs font-medium {eventStyles[item.event] ?? 'bg-gray-100 text-gray-600'}">{item.event}</span>{/if}{#if item.log_name && item.log_name !== 'default'}<span class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">{item.log_name}</span>{/if}</div><p class="mt-1 text-xs text-gray-500">{item.causer_id ? causers[item.causer_id] ?? 'Unknown user' : 'Guest'}{subjectLabel(item.subject_type, item.subject_id) ? ` · ${subjectLabel(item.subject_type, item.subject_id)}` : ''}{item.attribute_changes && Object.keys(item.attribute_changes).length ? ` · changed: ${Object.keys(item.attribute_changes).join(', ')}` : ''}</p></div><time datetime={item.created_at} class="shrink-0 whitespace-nowrap text-xs text-gray-400">{new Date(item.created_at).toLocaleString()}</time></div></li>{/each}
    </ul>{#if activities.length === 0}<div class="px-6 py-12 text-center text-gray-500">Nothing recorded yet.</div>{/if}</div>
</main></div>
