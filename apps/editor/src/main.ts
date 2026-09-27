import { createApp, defineAsyncComponent } from 'vue';
import { createPinia } from 'pinia';
import Loader from './Loader.vue';

import '@fontsource-variable/orbitron';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import '@fontsource/press-start-2p';
import '@fontsource/chakra-petch/500.css';
import './assets/reset.scss';
import './assets/theme.scss';

const AsyncApp = defineAsyncComponent({
  loader: () => import('./App.vue'),
  loadingComponent: Loader,
});

const app = createApp(AsyncApp);

app.use(createPinia());
app.mount('#app');
