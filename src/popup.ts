import { mount } from 'svelte'
import './app.css'
import PopupApp from './lib/components/popup/PopupApp.svelte'

const popupApp = mount(PopupApp, {
  target: document.getElementById('popup')!,
})

export default popupApp
