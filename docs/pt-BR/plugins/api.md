# Referência da API

Documentação de todas as exportações do pacote `plurima`.

## Instalação

```bash
npm install plurima
```

## Plugin

A classe base para todos os plugins. Seu plugin deve estender esta classe e ser exportado como default.

```typescript
import { Plugin } from 'plurima';

export default class MeuPlugin extends Plugin {
  activate() {
    // Obrigatório: Chamado quando o plugin é carregado
  }

  deactivate() {
    // Opcional: Chamado quando o plugin é descarregado
  }
}
```

### Métodos

#### `activate()`

**Obrigatório.** Chamado quando o plugin é carregado pelo Plurima. Use este método para inicializar seu plugin, registrar views, registrar comandos, configurar listeners de eventos, etc.

```typescript
activate() {
  console.log('Meu plugin está ativo!');
}
```

#### `deactivate()`

**Opcional.** Chamado quando o plugin é descarregado. Use este método para limpar recursos, remover listeners de eventos e realizar qualquer limpeza necessária.

```typescript
deactivate() {
  console.log('Meu plugin está sendo desativado');
}
```

### Propriedades

#### `manifest`

Retorna o objeto manifest do plugin. Somente leitura.

```typescript
activate() {
  console.log(`Plugin ${this.manifest.name} v${this.manifest.version}`);
}
```

**Tipo:** `PluginManifest`

#### `this.views`

API para registrar e abrir views.

##### `setAdapter(adapter: FrameworkAdapter): void`

Define o adaptador de framework para este plugin. Deve ser chamado antes de registrar views.

##### `register(definition: PluginViewDefinition): void`

Registra uma view. O framework é inferido do adapter definido.

##### `open(viewId: string): void`

Abre uma view pelo ID.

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

API para registrar e executar comandos.

##### `register(definition: PluginCommandDefinition): void`

Registra um comando. O ID será prefixado automaticamente com o ID do plugin.

##### `execute<T>(commandId: string, ...args: unknown[]): Promise<T>`

Executa um comando pelo ID. Se o ID não contiver ".", será prefixado com o ID do plugin.

##### `get(commandId: string): CommandDefinition | undefined`

Obtém a definição de um comando pelo ID. Se o ID não contiver ".", será prefixado com o ID do plugin.

```typescript
activate() {
  this.commands.register({
    id: "open",
    title: "Open Clock",
    handler: async () => this.views.open("clock"),
  });

  // Executa comando do próprio plugin
  await this.commands.execute("open");

  // Executa comando de outro plugin
  await this.commands.execute("other.plugin.command");
}
```

#### `this.settings`

API para registrar e gerenciar configurações.

##### `register(section: PluginSettingSection): void`

Registra uma seção de configurações.

##### `get<T>(key: string): T | undefined`

Obtém o valor de uma configuração.

##### `set<T>(key: string, value: T): void`

Define o valor de uma configuração.

##### `onChange<T>(key: string, callback: (value: T) => void): () => void`

Observa mudanças em uma configuração. Retorna uma função para cancelar a observação.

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

API pública de settings. Permite ler, escrever e observar configurações.

Para registrar settings, use `this.settings.register()` dentro de um Plugin.

```typescript
import { settings } from "plurima";

// Ler um valor
const format = settings.get<string>("clock.format");

// Escrever um valor
settings.set("clock.format", "24h");

// Observar mudanças
const unsubscribe = settings.onChange("clock.format", (value) => {
  console.log("Format changed:", value);
});
```

### Métodos

#### `get<T>(key: string): T | undefined`

Obtém o valor de uma configuração.

#### `set<T>(key: string, value: T): void`

Define o valor de uma configuração.

#### `onChange<T>(key: string, callback: (value: T) => void): () => void`

Observa mudanças em uma configuração. Retorna uma função para cancelar a observação.

## commands

API pública de commands. Permite executar e obter comandos.

Para registrar commands, use `this.commands.register()` dentro de um Plugin.

```typescript
import { commands } from "plurima";

// Executar um comando
await commands.execute("clock.open");

// Obter definição de um comando
const cmd = commands.get("clock.open");
```

### Métodos

#### `execute<T = unknown>(commandId: string, ...args: unknown[]): Promise<T>`

Executa um comando pelo ID.

#### `get(commandId: string): CommandDefinition | undefined`

Obtém a definição de um comando pelo ID. Retorna undefined se o comando não existir.

## adapters

Adaptadores de framework disponíveis para plugins. Use com `this.views.setAdapter()` dentro de um Plugin.

### Adaptadores Disponíveis

| Adaptador | Descrição |
|-----------|-----------|
| `adapters.react(React, ReactDOM)` | Adaptador React. Requer React e ReactDOM como argumentos. |
| `adapters.svelte` | Adaptador Svelte. |
| `adapters.vanilla` | Adaptador Vanilla JavaScript. |
| `adapters.webComponent` | Adaptador Web Components. |

## Tipos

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
  options?: SettingOption[];      // Para select/radio
  min?: number;                   // Para number
  max?: number;                   // Para number
  step?: number;                  // Para number
  placeholder?: string;           // Para string
  inline?: boolean;
}
```
