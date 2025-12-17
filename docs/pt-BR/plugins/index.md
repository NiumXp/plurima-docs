# Plugins

Plugins são extensões que adicionam novas funcionalidades ao Plurima. Eles são injetados em tempo de execução e podem fornecer views personalizadas, comandos, temas e mais.

## Manifest

Todo plugin requer um arquivo `manifest.json` na pasta raiz do plugin contendo metadados e declarações de recursos.

### Campos Obrigatórios

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | string | Identificador único usando notação de domínio reverso (ex: `com.autor.plugin`) |
| `name` | string | Nome de exibição do plugin |
| `version` | string | Versão semântica (ex: `1.0.0`) |

### Campos Opcionais

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `description` | string | Breve descrição do que o plugin faz |
| `author` | object | Informações do autor com campo `name` |
| `main` | string | Caminho para o arquivo JavaScript principal |
| `themes` | array | Lista de declarações de temas |

## Arquivo Principal

Se o plugin tiver um arquivo principal, ele deve exportar uma classe que estende `Plugin` do pacote `plurima` como export default.

```typescript
import { Plugin } from 'plurima';

export default class MeuPlugin extends Plugin {
  activate() {
    // Chamado quando o plugin é carregado
  }

  deactivate() {
    // Chamado quando o plugin é descarregado
  }
}
```

Veja a [Referência da API](./api) para documentação completa da classe `Plugin`.

## Temas

Plugins podem declarar temas personalizados através do array `themes` no manifest. Um plugin pode fornecer apenas temas sem um arquivo principal.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | string | Identificador único para o tema dentro do plugin |
| `name` | string | Nome de exibição mostrado aos usuários |
| `path` | string | Caminho para o arquivo CSS |
| `variants` | array (opcional) | Lista de variantes do tema (ex: `["dark", "light", "highcontrast"]`) |

Veja [Temas](./themes) para mais detalhes.
