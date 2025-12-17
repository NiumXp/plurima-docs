# API Reference

Documentation for all exports from the `plurima` package.

## Installation

```bash
npm install plurima
```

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

#### `this.views`

API for registering and opening views.

##### `setAdapter(adapter: FrameworkAdapter): void`

Sets the framework adapter for this plugin. Must be called before registering views.

##### `register(definition: PluginViewDefinition): void`

Registers a view. The framework is inferred from the adapter set.

##### `open(viewId: string): void`

Opens a view by ID.

```typescript
activate() {
  this.views.setAdapter(adapters.react(React, ReactDOM));

  this.views.register({
    id: "clock",
    title: "Clock",
    component: ClockView,
  });

  this.views.open("clock");
}
```

#### `this.commands`

API for registering and executing commands.

##### `register(definition: PluginCommandDefinition): void`

Registers a command. The ID will be automatically prefixed with the plugin ID.

##### `execute<T>(commandId: string, ...args: unknown[]): Promise<T>`

Executes a command by ID. If the ID does not contain ".", it will be prefixed with the plugin ID.

##### `get(commandId: string): CommandDefinition | undefined`

Gets the definition of a command by ID. If the ID does not contain ".", it will be prefixed with the plugin ID.

```typescript
activate() {
  this.commands.register({
    id: "open",
    title: "Open Clock",
    handler: async () => this.views.open("clock"),
  });

  // Execute own plugin command
  await this.commands.execute("open");

  // Execute another plugin's command
  await this.commands.execute("other.plugin.command");
}
```

#### `this.settings`

API for registering and managing settings.

##### `register(section: PluginSettingSection): void`

Registers a settings section.

##### `get<T>(key: string): T | undefined`

Gets the value of a setting.

##### `set<T>(key: string, value: T): void`

Sets the value of a setting.

##### `onChange<T>(key: string, callback: (value: T) => void): () => void`

Observes changes to a setting. Returns a function to cancel the observation.

```typescript
activate() {
  this.settings.register({
    id: "clock",
    label: "Clock",
    subsections: [{
      id: "clock.format",
      label: "Time Format",
      settings: [{
        id: "clock.format.use24Hour",
        label: "Use 24-hour format",
        type: "boolean",
        default: true,
      }],
    }],
  });

  const use24Hour = this.settings.get<boolean>("clock.format.use24Hour");

  this.settings.onChange("clock.format.use24Hour", (value) => {
    console.log("Setting changed:", value);
  });
}
```

## settings

Public API for settings. Allows reading, writing, and observing settings.

To register settings, use `this.settings.register()` inside a Plugin.

```typescript
import { settings } from "plurima";

// Read a value
const format = settings.get<string>("clock.format");

// Write a value
settings.set("clock.format", "24h");

// Observe changes
const unsubscribe = settings.onChange("clock.format", (value) => {
  console.log("Format changed:", value);
});
```

### Methods

#### `get<T>(key: string): T | undefined`

Gets the value of a setting.

#### `set<T>(key: string, value: T): void`

Sets the value of a setting.

#### `onChange<T>(key: string, callback: (value: T) => void): () => void`

Observes changes to a setting. Returns a function to cancel the observation.

## commands

Public API for commands. Allows executing and getting commands.

To register commands, use `this.commands.register()` inside a Plugin.

```typescript
import { commands } from "plurima";

// Execute a command
await commands.execute("clock.open");

// Get a command definition
const cmd = commands.get("clock.open");
```

### Methods

#### `execute<T = unknown>(commandId: string, ...args: unknown[]): Promise<T>`

Executes a command by ID.

#### `get(commandId: string): CommandDefinition | undefined`

Gets the definition of a command by ID. Returns undefined if the command does not exist.

## adapters

Framework adapters available for plugins. Use with `this.views.setAdapter()` inside a Plugin.

### Available Adapters

| Adapter | Description |
|---------|-------------|
| `adapters.react(React, ReactDOM)` | React adapter. Requires React and ReactDOM as arguments. |
| `adapters.svelte` | Svelte adapter. |
| `adapters.vanilla` | Vanilla JavaScript adapter. |
| `adapters.webComponent` | Web Components adapter. |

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
  variants: string[];
}
```

### PluginViewDefinition

```typescript
interface PluginViewDefinition {
  id: string;
  title: string;
  brief?: string;
  description?: string;
  component: unknown;
  props?: Record<string, unknown>;
}
```

### PluginCommandDefinition

```typescript
interface PluginCommandDefinition {
  id: string;
  title?: string;
  description?: string;
  category?: string;
  handler: (...args: unknown[]) => Promise<unknown>;
}
```

### CommandDefinition

```typescript
interface CommandDefinition {
  id: string;
  title?: string;
  description?: string;
  category?: string;
  handler: (...args: unknown[]) => Promise<unknown>;
}
```

### PluginSettingSection

```typescript
interface PluginSettingSection {
  id: string;
  label: string;
  subsections: PluginSettingSubsection[];
}

interface PluginSettingSubsection {
  id: string;
  label: string;
  settings: SettingDefinition[];
}
```

### SettingDefinition

```typescript
type SettingType =
  | "boolean"
  | "string"
  | "number"
  | "select"
  | "radio"
  | "filepath"
  | "color";

interface SettingOption {
  label: string;
  value: string | number;
}

interface SettingDefinition {
  id: string;
  label: string;
  description?: string;
  type: SettingType;
  default: unknown;
  options?: SettingOption[];      // For select/radio
  min?: number;                   // For number
  max?: number;                   // For number
  step?: number;                  // For number
  placeholder?: string;           // For string
  inline?: boolean;
}
```
