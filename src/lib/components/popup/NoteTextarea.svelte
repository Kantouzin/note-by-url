<script lang="ts">
  import { onMount } from 'svelte';
  import { _ } from 'svelte-i18n';
  import { SAVE_DELAY_MS } from '../../../config';
  import {
    getCurrentHostname,
    loadNote,
    saveNote,
  } from '../../functions/popup-function';

  let note = '';
  let saveTimeout: ReturnType<typeof setTimeout> | null = null;
  let isSaving = false;
  let hostname: string | null = null;

  onMount(async () => {
    hostname = await getCurrentHostname();
    note = await loadNote(hostname);
  });

  function handleInput() {
    isSaving = true;
    if (saveTimeout) {
      clearTimeout(saveTimeout);
    }
    saveTimeout = setTimeout(async () => {
      await saveNote(hostname, note);
      isSaving = false;
    }, SAVE_DELAY_MS);
  }
</script>

<textarea
  placeholder={$_('popup.placeholder')}
  bind:value={note}
  on:input={handleInput}
  class="w-full h-48 p-2 text-base resize-y border-2 border-gray-400 transition-colors duration-300 outline-none"
  class:border-red-500={isSaving}
  class:border-green-500={!isSaving}
/>
