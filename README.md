# DeepSafe Website

## 🛠 Setup

Make sure to install the dependencies:

```bash
# yarn (recommended)
yarn install

# or npm
npm install

# or pnpm
pnpm install
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory with the necessary environment variables.

## 💻 Development

Start the development server on `http://localhost:4005`:

```bash
# yarn
yarn dev

# or npm
npm run dev

# or pnpm
pnpm dev
```

## 🎨 Code Style & Formatting

This project uses ESLint for code linting and formatting:

```bash
# Check for linting issues
yarn lint

# Auto-fix linting issues
yarn lint:fix
```

## 🖼 Icons and SVG

### Using Icon Library

For icons, search at [Icones](https://icones.js.org/), copy the icon name and use it directly:

```vue
<UIcon name="i-heroicons-moon" />
```

### Custom SVG Icons

For custom SVG files, place them in `/assets/icons` and use them as components with `Icon` prefix:

```vue
<IconBool />
```

## 🚀 Production

Build the application for production:

```bash
# yarn
yarn build

# or npm
npm run build

# or pnpm
pnpm build
```

Locally preview production build:

```bash
# yarn
yarn preview

# or npm
npm run preview

# or pnpm
pnpm preview
```

## 📁 Project Structure

```
app/
├── assets/          # Static assets (styles, icons, images)
├── blocks/          # Page-specific components
├── components/      # Reusable Vue components
├── composables/     # Vue composables for shared logic
├── layouts/         # Application layouts
├── locales/         # Internationalization files
├── pages/           # Route pages
├── plugins/         # Nuxt plugins
├── types/           # TypeScript type definitions
└── utils/           # Utility functions

public/              # Public static files
server/              # Server-side code
tools/               # Build and development tools
```

## 🔗 Key Pages

- **Home** (`/`) - Landing page with DeepSafe introduction
- **Guardian** (`/guardian`) - Guardian node information
- **Verifier** (`/verifier`) - Verifier node details
- **Ecosystem** (`/ecosystem`) - DeepSafe ecosystem overview

## 🌐 Deployment

For deployment instructions, check out the [Nuxt 3 deployment documentation](https://nuxt.com/docs/getting-started/deployment).

## 📝 License

This project is private and proprietary to DeepSafe.

## 🤝 Contributing

Please follow the established code style and run linting before submitting any changes:

```bash
yarn lint:fix
```
