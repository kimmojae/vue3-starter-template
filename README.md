# Vue 3 Starter Template

> A modern, production-ready Vue 3 starter template with TypeScript, Tailwind CSS v4, and essential tooling pre-configured.

## ✨ Features

### Core Stack
- ⚡ **[Vue 3](https://vuejs.org/)** - Composition API with `<script setup>`
- 🎨 **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS with latest features
- 📘 **[TypeScript](https://www.typescriptlang.org/)** - Full type safety
- ⚡ **[Vite](https://vitejs.dev/)** - Lightning fast development

### Routing & State Management
- 🛣️ **[Vue Router](https://router.vuejs.org/)** - File-based routing with [unplugin-vue-router](https://github.com/posva/unplugin-vue-router)
- 📦 **[Pinia](https://pinia.vuejs.org/)** - State management with persistence support
- 🎯 **[VueUse](https://vueuse.org/)** - Collection of essential Vue Composition Utilities

### Data Fetching & API
- 🔄 **[TanStack Query](https://tanstack.com/query)** - Powerful server state management
- 🌐 **[Axios](https://axios-http.com/)** - Promise-based HTTP client
- 🎭 **[MSW](https://mswjs.io/)** - API mocking for development and testing

### Styling & UI
- 💅 **Custom Theme System** - Dark mode support with CSS variables
- 🔤 **[Pretendard](https://github.com/orioncactus/pretendard)** - Korean-optimized web font
- 🎨 **[Lucide Vue Next](https://lucide.dev/)** - Beautiful & consistent icons
- 🎯 **[@iconify/vue](https://iconify.design/)** - Unified icon framework

### Developer Experience
- 📝 **[ESLint](https://eslint.org/)** - Code linting with Vue & TypeScript support
- 🎨 **[Prettier](https://prettier.io/)** - Opinionated code formatting
- 🔧 **[unplugin-auto-import](https://github.com/unplugin/unplugin-auto-import)** - Auto import APIs
- 🧩 **[unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components)** - Auto import components
- 🛠️ **[Vue Devtools](https://devtools.vuejs.org/)** - Browser extension for debugging

## 📋 Requirements

- **Node.js**: `^20.19.0 || >=22.12.0`
- **Package Manager**: [pnpm](https://pnpm.io/) (recommended)

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd vue3-starter-template

# Install dependencies
pnpm install
```

### Development

```bash
# Start dev server at http://localhost:5173
pnpm dev
```

### Build

```bash
# Type-check and build for production
pnpm build

# Preview production build locally
pnpm preview
```

### Code Quality

```bash
# Lint and fix code
pnpm lint

# Format code with Prettier
pnpm format

# Type-check only
pnpm type-check
```

## 📖 Documentation

### General Guides
- [페이지 템플릿 가이드](./docs/PAGE_TEMPLATE.md) - 새 페이지 작성 시 사용할 표준 템플릿
- [컴포넌트 템플릿 가이드](./docs/COMPONENT_TEMPLATE.md) - 새 컴포넌트 작성 시 사용할 표준 템플릿
- [VSCode Snippets 설정](./docs/VSCODE_SNIPPETS.md) - 코드 스니펫으로 빠르게 생성하기

### Feature Guides
- [Tailwind CSS v4 가이드](./docs/TAILWIND_V4.md) - Tailwind v4 사용법과 마이그레이션 가이드
- [상태 관리 가이드](./docs/STATE_MANAGEMENT.md) - Pinia 사용법과 모범 사례
- [Vue Query 가이드](./docs/VUE_QUERY_GUIDE.md) - TanStack Query 사용법

## 🛠️ Recommended IDE Setup

### VS Code Extensions

- [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (Volar) - Vue language support
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) - Code linting
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) - Code formatting
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - Tailwind class autocomplete

**Note**: Make sure to disable Vetur if you have it installed.

### Browser Extensions

#### Chromium-based browsers (Chrome, Edge, Brave, etc.)
- [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- [Turn on Custom Object Formatter](http://bit.ly/object-formatters)

#### Firefox
- [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
- [Turn on Custom Object Formatter](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## 📁 Project Structure

```
vue3-starter-template/
├── public/              # Static assets
├── src/
│   ├── assets/          # Stylesheets, fonts, images
│   │   └── main.css     # Global styles & Tailwind
│   ├── components/      # Reusable Vue components
│   ├── composables/     # Vue composables
│   ├── layouts/         # Layout components
│   ├── pages/           # File-based route pages
│   ├── stores/          # Pinia stores
│   ├── App.vue          # Root component
│   └── main.ts          # Application entry point
├── docs/                # Project documentation
└── vite.config.ts       # Vite configuration
```

## 🎨 Styling with Tailwind CSS v4

This template uses **Tailwind CSS v4** with a custom theme system:

- **CSS Variables**: All theme colors use CSS variables for easy customization
- **Dark Mode**: Built-in dark mode support with `.dark` class
- **Custom Theme**: Pre-configured with design tokens in `src/assets/main.css`

See [Tailwind v4 Guide](./docs/TAILWIND_V4.md) for detailed usage.

## 🔧 Type Support for `.vue` Imports

TypeScript cannot handle type information for `.vue` imports by default, so we use `vue-tsc` for type checking instead of `tsc`. In your editor, you'll need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## 📦 Recommended Libraries

While this template provides essential tooling, here are some commonly used libraries you might want to add:

### UI Component Libraries
- [shadcn-vue](https://www.shadcn-vue.com/) - Re-usable components built with Radix Vue & Tailwind
- [Naive UI](https://www.naiveui.com/) - Complete Vue 3 UI library
- [PrimeVue](https://primevue.org/) - Rich UI component library
- [Radix Vue](https://www.radix-vue.com/) - Unstyled, accessible components

### Utility Libraries
- [clsx](https://github.com/lukeed/clsx) - Conditional class names utility
- [tailwind-merge](https://github.com/dcastil/tailwind-merge) - Merge Tailwind classes without conflicts
- [class-variance-authority](https://cva.style/docs) - Type-safe variant system for components

### Form & Validation
- [VeeValidate](https://vee-validate.logaretm.com/) - Form validation
- [Zod](https://zod.dev/) - TypeScript-first schema validation

### Testing
- [Vitest](https://vitest.dev/) - Unit testing framework
- [Testing Library](https://testing-library.com/docs/vue-testing-library/intro/) - Component testing utilities

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with ❤️ using Vue 3 & Vite
