# Temas

Temas permitem que plugins personalizem a aparência do Plurima. Cada plugin pode declarar múltiplos temas em seu manifest.

## Declarando Temas

Adicione um array `themes` ao seu `manifest.json`:

```json
{
  "id": "com.autor.meu-plugin",
  "name": "Meu Plugin",
  "version": "1.0.0",
  "plurima": "^1.0.0",

  "themes": [
    {
      "id": "dark",
      "name": "Meu Tema Escuro",
      "path": "dist/themes/dark.css",
      "variants": ["default"]
    },
    {
      "id": "light",
      "name": "Meu Tema Claro",
      "path": "dist/themes/light.css",
      "variants": ["default"]
    }
  ]
}
```

## Propriedades do Tema

| Propriedade | Tipo | Obrigatório | Descrição |
|-------------|------|-------------|-----------|
| `id` | string | Sim | Identificador único dentro do plugin |
| `name` | string | Sim | Nome de exibição mostrado no seletor de temas |
| `path` | string | Sim | Caminho relativo para o arquivo CSS |
| `variants` | array | Sim | Lista de variantes do tema (ex: `["light", "dark"]`) |

## Escrevendo CSS do Tema

Arquivos CSS de tema são CSS padrão que são injetados na aplicação. Use propriedades personalizadas CSS para máxima flexibilidade:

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

## Múltiplos Temas

Você pode fornecer múltiplos temas para dar opções aos usuários:

```json
"themes": [
  {
    "id": "default",
    "name": "Tema Padrão",
    "path": "dist/themes/default.css",
    "variants": ["light", "dark", "high-contrast"]
  },
  {
    "id": "ocean",
    "name": "Tema Oceano",
    "path": "dist/themes/ocean.css",
    "variants": ["light", "dark"]
  }
]
```

## Variantes de Tema

Variantes permitem que um único tema ofereça múltiplas opções de estilo que os usuários podem alternar dentro da aplicação. A propriedade `variants` é obrigatória e deve conter pelo menos um valor.

### Declarando Variantes

```json
{
  "id": "modern",
  "name": "Tema Moderno",
  "path": "dist/themes/modern.css",
  "variants": ["light", "dark"]
}
```

Exemplos de arrays de variantes válidos:
- `["light", "dark"]` - Variantes de modo claro e escuro
- `["default"]` - Tema com variante única
- `["vibrant", "glass"]` - Variantes de estilo personalizadas

### Estilizando Variantes

Use o seletor de atributo `data-variant` para definir estilos para cada variante:

```css
/* Variante padrão/clara */
:root, [data-variant='light'] {
  --background-primary: #ffffff;
  --text-primary: #1a1a1a;
}

/* Variante escura */
[data-variant='dark'] {
  --background-primary: #1a1a1a;
  --text-primary: #ffffff;
}
```

Quando o usuário alterna as variantes na aplicação, o atributo `data-variant` no elemento raiz é atualizado, e as regras CSS correspondentes são aplicadas.

## Próximos Passos

Veja a [Referência de Estilização](./styling-reference) para uma lista completa de variáveis CSS, classes e estrutura HTML disponíveis para temas.
