import { mount } from 'svelte';
import OptionsApp from './lib/components/options/OptionsApp.svelte';

const optionsApp = mount(OptionsApp, {
  target: document.getElementById('options')!,
});

export default optionsApp;
