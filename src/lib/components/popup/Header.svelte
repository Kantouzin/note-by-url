<script lang="ts">
  import Icon from '@iconify/svelte';
  import { _ } from 'svelte-i18n';

  function openOptions() {
    if (chrome.runtime?.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open('options.html');
    }
  }
</script>

<div class="flex items-center justify-between w-full mb-4">
  <h1 class="text-xl font-bold text-center flex-grow">{$_('popup.title')}</h1>
  <button on:click={openOptions} class="ml-2 p-1">
    <Icon icon="mdi:cog" class="w-6 h-6 cursor-pointer" />
  </button>
</div>
