# Themes

Themes allow plugins to customize the appearance of Plurima. Each plugin can declare multiple themes in its manifest.

## Declaring Themes

Add a `themes` array to your `manifest.json`:

```json
{
  "id": "com.author.my-plugin",
  "name": "My Plugin",
  "version": "1.0.0",
  "plurima": "^1.0.0",

  "themes": [
    {
      "id": "dark",
      "name": "My Dark Theme",
      "path": "dist/themes/dark.css",
      "variants": ["default"]
    },
    {
      "id": "light",
      "name": "My Light Theme",
      "path": "dist/themes/light.css",
      "variants": ["default"]
    }
  ]
}
```

## Theme Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | string | Yes | Unique identifier within the plugin |
| `name` | string | Yes | Display name shown in the theme picker |
| `path` | string | Yes | Relative path to the CSS file |
| `variants` | array | Yes | List of theme variants (e.g., `["light", "dark"]`) |

## Writing Theme CSS

Theme CSS files are standard CSS that get injected into the application. Use CSS custom properties for maximum flexibility:

```css
/* dist/themes/dark.css */
:root {
  --background-primary: #1a1a1a;
  --background-secondary: #2d2d2d;
  --text-primary: #ffffff;
  --text-secondary: #a0a0a0;
  --accent-color: #007acc;
}

.my-plugin-container {
  background: var(--background-primary);
  color: var(--text-primary);
}
```

## Multiple Themes

You can provide multiple themes to give users options:

```json
"themes": [
  {
    "id": "default",
    "name": "Default Theme",
    "path": "dist/themes/default.css",
    "variants": ["light", "dark", "high-contrast"]
  },
  {
    "id": "ocean",
    "name": "Ocean Theme",
    "path": "dist/themes/ocean.css",
    "variants": ["light", "dark"]
  }
]
```

## Theme Variants

Variants allow a single theme to offer multiple style options that users can switch between within the application. The `variants` property is required and must contain at least one value.

### Declaring Variants

```json
{
  "id": "modern",
  "name": "Modern Theme",
  "path": "dist/themes/modern.css",
  "variants": ["light", "dark"]
}
```

Examples of valid variant arrays:
- `["light", "dark"]` - Light and dark mode variants
- `["default"]` - Single variant theme
- `["vibrant", "glass"]` - Custom style variants

### Styling Variants

Use the `data-variant` attribute selector to define styles for each variant:

```css
/* Default/Light variant */
:root, [data-variant='light'] {
  --background-primary: #ffffff;
  --text-primary: #1a1a1a;
}

/* Dark variant */
[data-variant='dark'] {
  --background-primary: #1a1a1a;
  --text-primary: #ffffff;
}
```

When the user switches variants in the application, the `data-variant` attribute on the root element is updated, and the corresponding CSS rules are applied.

## Next Steps

See the [Styling Reference](./styling-reference) for a complete list of CSS variables, classes, and HTML structure available for theming.
