import DefaultTheme from 'vitepress/theme-without-fonts';
import '@fontsource-variable/orbitron';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import '@fontsource/press-start-2p';
import '@fontsource/chakra-petch/500.css';
import './styles/suils.css';
import Layout from './Layout.vue';

export default {
  extends: DefaultTheme,
  Layout,
};
