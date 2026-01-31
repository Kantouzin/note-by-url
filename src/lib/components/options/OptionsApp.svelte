<script lang="ts">
  import { _, isLoading } from 'svelte-i18n';
  import '../../../locales/i18n';
</script>

<main>
  {#if !$isLoading}
    <h1>{$_('options.title')}</h1>
  {/if}
</main>
