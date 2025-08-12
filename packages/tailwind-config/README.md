# Tailwind CSS v4 Configuration

This package provides a shared Tailwind CSS v4 configuration for the entire monorepo, ensuring consistent styling across all applications.

## Features

- **Tailwind CSS v4**: Latest version with modern CSS features
- **Custom Theme Variables**: Extended color palette, spacing, typography, and shadows
- **Shared Configuration**: Consistent styling across all apps in the monorepo
- **Vite Integration**: Optimized for Vite-based applications
- **Custom Utilities**: Additional utility classes for enhanced development

## Setup

### 1. Install Dependencies

Each app needs these dependencies:

```json
{
  "dependencies": {
    "@repo/tailwind-config": "workspace:*",
    "@tailwindcss/vite": "^4.1.11",
    "tailwindcss": "^4.1.5"
  }
}
```

### 2. Configure Vite

Add the Tailwind plugin to your `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### 3. Import Styles

In your main CSS file (e.g., `src/index.css`):

```css
@import "@repo/tailwind-config";
```

## Custom Theme Variables

### Colors
- `--color-blue-1000`: Custom blue (#2a8af6)
- `--color-purple-1000`: Custom purple (#a853ba)
- `--color-red-1000`: Custom red (#e92a67)

### Spacing
- `--spacing-18`: 4.5rem
- `--spacing-88`: 22rem

### Typography
- `--font-size-2xs`: 0.625rem
- `--font-size-3xl`: 1.875rem

### Border Radius
- `--radius-xl`: 0.75rem
- `--radius-2xl`: 1rem

### Shadows
- `--shadow-soft`: Subtle shadow for cards
- `--shadow-medium`: Medium shadow for elevated elements

## Custom Utility Classes

### Text Utilities
- `.text-balance`: Balanced text wrapping
- `.bg-gradient-radial`: Radial gradient backgrounds

### Scrollbar Utilities
- `.scrollbar-hide`: Hide scrollbars across browsers

## Usage Examples

### Custom Colors
```html
<div class="bg-blue-1000 text-white p-4 rounded-lg">
  Custom Blue Background
</div>
```

### Extended Spacing
```html
<div class="p-18 m-88">
  Extended spacing utilities
</div>
```

### Custom Shadows
```html
<div class="shadow-soft">
  Card with soft shadow
</div>
```

## Development

### Adding New Theme Variables

1. Add the variable to `shared-styles.css` in the `@theme` block
2. Update `tailwind.config.js` to include the new variable
3. Rebuild the affected applications

### Adding New Utilities

1. Add utility classes to `shared-styles.css` in the `@layer utilities` block
2. Use standard Tailwind CSS syntax and conventions

## Architecture

```
packages/tailwind-config/
├── shared-styles.css      # Main Tailwind imports and custom variables
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Package metadata and exports
```

## Benefits

- **Consistency**: All apps use the same design tokens
- **Maintainability**: Centralized configuration management
- **Performance**: Shared CSS reduces bundle sizes
- **Developer Experience**: IntelliSense support for custom utilities
- **Scalability**: Easy to extend and modify across the monorepo

## Troubleshooting

### Styles Not Loading
1. Ensure `@repo/tailwind-config` is installed as a dependency
2. Check that the import path is correct in your CSS file
3. Verify Vite plugin is properly configured

### Custom Variables Not Working
1. Check that variables are defined in the `@theme` block
2. Ensure the variable names match between CSS and config
3. Rebuild the application after changes

### Build Errors
1. Verify all dependencies are installed
2. Check TypeScript configuration for proper module resolution
3. Ensure workspace dependencies are properly configured
