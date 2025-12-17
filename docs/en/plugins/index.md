# Plugins

Plugins are extensions that add new functionality to Plurima. They are injected at runtime and can provide custom views, commands, themes, and more.

## Manifest

Every plugin requires a `manifest.json` file in the root folder containing metadata and resource declarations.

### Required Fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier using reverse domain notation (e.g., `com.author.plugin`) |
| `name` | string | Display name of the plugin |
| `version` | string | Semantic version (e.g., `1.0.0`) |

### Optional Fields

| Field | Type | Description |
|-------|------|-------------|
| `description` | string | Brief description of what the plugin does |
| `author` | object | Author information with `name` field |
| `main` | string | Path to the main JavaScript file |
| `themes` | array | List of theme declarations |

## Main File

If the plugin has a main file, it must export a class that extends `Plugin` from the `plurima` package as the default export.

```typescript
import { Plugin } from 'plurima';

export default class MyPlugin extends Plugin {
  activate() {
    // Called when the plugin is loaded
  }

  deactivate() {
    // Called when the plugin is unloaded
  }
}
```

See the [API Reference](./api) for full documentation of the `Plugin` class.

## Themes

Plugins can declare custom themes via the `themes` array in the manifest. A plugin can provide only themes without a main file.

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier for the theme within the plugin |
| `name` | string | Display name shown to users |
| `path` | string | Path to the CSS file |
| `variants` | array | List of theme variants (e.g., `["dark", "light"]`) |

See [Themes](./themes) for more details.
