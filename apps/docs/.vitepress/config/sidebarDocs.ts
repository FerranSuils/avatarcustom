import { DefaultTheme } from 'vitepress';

const sidebar: DefaultTheme.SidebarItem[] = [
  {
    text: 'Getting started',
    items: [
      { text: 'What is Suils?', link: '/introduction/' },
      { text: 'Quick start', link: '/getting-started/' },
    ],
  },
  {
    text: 'HTTP API',
    items: [{ text: 'API reference', link: '/how-to-use/http-api/' }],
  },
  {
    text: 'Integrate',
    items: [
      { text: 'HTML & CSS', link: '/guides/html/' },
      { text: 'React', link: '/guides/use-the-library-with-react/' },
      { text: 'Vue', link: '/guides/use-the-library-with-vue/' },
      { text: 'Next.js', link: '/guides/use-the-library-with-next-js/' },
      {
        text: 'Gravatar default image',
        link: '/guides/use-the-http-api-as-gravatar-default-image/',
      },
      {
        text: 'Avatar placeholders',
        link: '/guides/use-as-avatar-placeholder/',
      },
    ],
  },
  {
    text: 'Self-hosting',
    items: [
      { text: 'Run it yourself', link: '/guides/host-the-http-api-yourself/' },
    ],
  },
  {
    text: 'More',
    items: [
      { text: 'Styles', link: '/styles/' },
      { text: 'Licenses', link: '/licenses/' },
    ],
  },
];

export default sidebar;
