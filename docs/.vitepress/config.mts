import { defineConfig } from 'vitepress'
import { generateSidebar } from 'vitepress-sidebar'

const commonSidebarOptions = {
  useTitleFromFileHeading: true,
  useFolderTitleFromIndexFile: true,
  useFolderLinkFromIndexFile: true,
  collapsed: true,
}

export default defineConfig({
  title: "Plurima Docs",
  description: "Documentation for Plurima app",

  locales: {
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
    },
    'pt-BR': {
      label: 'Português',
      lang: 'pt-BR',
      link: '/pt-BR/',
    },
  },

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
    ],

    sidebar: generateSidebar([
      {
        documentRootPath: "/docs",
        scanStartPath: "en",
        basePath: "/en/",
        resolvePath: "/en/",
        ...commonSidebarOptions,
      },
      {
        documentRootPath: "/docs",
        scanStartPath: "pt-BR",
        basePath: "/pt-BR/",
        resolvePath: "/pt-BR/",
        ...commonSidebarOptions,
      },
    ]),

    socialLinks: [
      { icon: 'github', link: 'https://github.com/NiumXp/plurima-docs' },
      { icon: 'discord', link: 'https://discord.gg/Q6qjtY7D8F' },
    ],
  },
})
