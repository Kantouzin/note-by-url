<script lang="ts">
  import { _, isLoading } from 'svelte-i18n';
  import '../../../locales/i18n';
  import Header from './Header.svelte';
  import NoteTextarea from './NoteTextarea.svelte';
</script>

<main class="flex flex-col items-center mx-auto p-4 max-w-sm w-full space-y-4">
  {#if !$isLoading}
    <Header />
    <NoteTextarea />
  {/if}
</main>
