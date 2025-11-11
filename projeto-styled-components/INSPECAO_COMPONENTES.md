# 🔍 Guia de Inspeção de Componentes com React Developer Tools

## 📦 Instalação do React Developer Tools

### Para Google Chrome / Edge:
1. Acesse: https://chrome.google.com/webstore/
2. Pesquise por "React Developer Tools"
3. Clique em "Adicionar ao Chrome/Edge"

### Para Firefox:
1. Acesse: https://addons.mozilla.org/
2. Pesquise por "React Developer Tools"
3. Clique em "Adicionar ao Firefox"

---

## 🛠️ Como Usar o React DevTools

### 1. Abrir o DevTools
- Pressione `F12` ou `Ctrl+Shift+I` (Windows/Linux)
- Ou clique com botão direito → "Inspecionar"
- Você verá duas novas abas: **⚛️ Components** e **⚛️ Profiler**

### 2. Aba Components

#### 🔎 Inspecionar o CardProduto:
1. Abra a aba **⚛️ Components**
2. Na árvore de componentes à esquerda, você verá:
   ```
   App
   └── CardProduto (×6)
   ```
3. Clique em qualquer `CardProduto` para ver suas props

#### 📊 Props Visíveis do CardProduto:
Ao selecionar um CardProduto, você verá no painel direito:
```
props
├── nome: "Notebook Gamer" (ou outro produto)
├── preco: 4599.99 (ou outro valor)
├── adicionado: false (ou true se clicado)
└── onAdicionar: ƒ () { ... }
```

#### 🎯 Testando a Estilização Dinâmica:
1. Observe a prop `adicionado: false` (botão cinza #6c757d)
2. Clique no botão "Adicionar ao carrinho" na página
3. A prop muda para `adicionado: true` (botão verde #198754)
4. O React DevTools atualiza em tempo real!

### 3. Inspecionar o Estado do App

1. Selecione o componente `App` na árvore
2. Veja o **state** com o array de produtos:
   ```
   hooks
   └── State
       └── [Array(6)]
           ├── 0: {id: 1, nome: "Notebook Gamer", preco: 4599.99, adicionado: false}
           ├── 1: {id: 2, nome: "Mouse Wireless", preco: 149.90, adicionado: false}
           ├── ...
   ```

### 4. Editar Props em Tempo Real (Para Testes)

1. Selecione um `CardProduto`
2. No painel direito, clique na prop que quer editar
3. Exemplos de testes:
   - Mude `adicionado` de `false` para `true` → Veja o botão ficar verde
   - Mude `preco` para `99.99` → Veja o preço atualizar
   - Mude `nome` para `"Teste"` → Veja o nome mudar

### 5. Inspecionar Styled Components

Para ver os estilos aplicados:
1. Selecione um CardProduto no React DevTools
2. Clique com botão direito no elemento real na página
3. Vá para a aba **Elements** (HTML)
4. No painel **Styles** você verá:
   ```css
   .sc-[hash] {
     background-color: #ffffff;
     border-radius: 8px;
     /* ... outros estilos do CardContainer */
   }
   ```

### 6. Verificar Renderizações (Performance)

Na aba **⚛️ Profiler**:
1. Clique em "Record" (círculo azul)
2. Interaja com os botões dos cards
3. Pare a gravação
4. Veja quais componentes re-renderizaram e o tempo gasto

---

## 🎯 Pontos Chave para Verificar no Projeto

### ✅ CardProduto Component
- ✓ Prop `nome` (string)
- ✓ Prop `preco` (number)
- ✓ Prop `adicionado` (boolean) - **Estilização dinâmica**
- ✓ Prop `onAdicionar` (function)

### ✅ Comportamento Dinâmico do Botão
- **Estado `adicionado: false`**
  - Cor de fundo: `#6c757d` (cinza)
  - Texto: "Adicionar ao carrinho"
  - Hover: `#5c636a` (cinza mais escuro)

- **Estado `adicionado: true`**
  - Cor de fundo: `#198754` (verde)
  - Texto: "Adicionado ✓"
  - Hover: `#157347` (verde mais escuro)

### ✅ Styled Components Criados
1. `CardContainer` - Container do card
2. `NomeProduto` - Título do produto
3. `Preco` - Preço formatado
4. `BotaoAdicionar` - Botão com estilização dinâmica (usa prop `$adicionado`)

---

## 💡 Dicas Úteis

### Atalhos do React DevTools:
- `Ctrl+F` na aba Components - Buscar componente por nome
- Clicar no ícone 🎯 - Selecionar elemento na página
- `$r` no console - Acessa o componente selecionado

### Debug no Console:
Com um componente selecionado, teste no console:
```javascript
// Acessa o componente selecionado
$r

// Ver props
$r.props

// Ver estado (se houver)
$r.state
```

### Extensão React DevTools Highlighting:
- Componentes que re-renderizam aparecem com borda colorida
- Verde = renderização rápida
- Amarelo/Vermelho = renderização lenta

---

## 🧪 Testes Sugeridos

1. **Teste de Props Dinâmicas:**
   - Clique em "Adicionar ao carrinho"
   - Veja `adicionado` mudar de `false` → `true` no DevTools
   - Veja a cor do botão mudar de cinza → verde

2. **Teste de Estado:**
   - Adicione vários produtos ao carrinho
   - No componente `App`, veja o array `produtos` atualizar

3. **Teste de Re-renderização:**
   - Use o Profiler para ver se apenas o card clicado re-renderiza
   - Confirme que outros cards não re-renderizam desnecessariamente

---

## 📚 Recursos Adicionais

- **Documentação Oficial:** https://react.dev/learn/react-developer-tools
- **Styled Components DevTools:** https://styled-components.com/docs/tooling
- **Tutorial em Vídeo:** Busque "React DevTools tutorial" no YouTube

---

**🎉 Aplicação rodando em:** http://localhost:5173/

**Pressione F12 e acesse a aba ⚛️ Components para começar a inspecionar!**
