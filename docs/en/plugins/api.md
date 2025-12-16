# API Reference

Documentation for all exports from the `plurima` package.

## Plugin

The base class for all plugins. Your plugin must extend this class and be exported as default.

```typescript
import { Plugin } from 'plurima';

export default class MyPlugin extends Plugin {
  activate() {
    // Required: Called when the plugin is loaded
  }

  deactivate() {
    // Optional: Called when the plugin is unloaded
  }
}
```

### Methods

#### `activate()`

**Required.** Called when the plugin is loaded by Plurima. Use this method to initialize your plugin, register views, set up event listeners, etc.

```typescript
activate() {
  console.log('My plugin is now active!');
}
```

#### `deactivate()`

**Optional.** Called when the plugin is unloaded. Use this method to clean up resources, remove event listeners, and perform any necessary teardown.

```typescript
deactivate() {
  console.log('My plugin is being deactivated');
}
```

### Properties

#### `manifest`

Returns the plugin's manifest object. Read-only.

```typescript
activate() {
  console.log(`Plugin ${this.manifest.name} v${this.manifest.version}`);
}
```

**Type:** `PluginManifest`

## Types

### PluginManifest

```typescript
interface PluginManifest {
  id: string;
  name: string;
  version: string;
  description?: string;
  author?: {
    name: string;
  };
  main?: string;
  themes?: PluginTheme[];
}
```

### PluginTheme

```typescript
interface PluginTheme {
  id: string;
  name: string;
  path: string;
}
```
