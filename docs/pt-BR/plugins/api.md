# Referência da API

Documentação de todas as exportações do pacote `plurima`.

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

**Obrigatório.** Chamado quando o plugin é carregado pelo Plurima. Use este método para inicializar seu plugin, registrar views, configurar listeners de eventos, etc.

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
}
```
