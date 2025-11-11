/**
 * APLICAÇÃO PRINCIPAL - LOJA DE PRODUTOS
 * 
 * Demonstração de CSS-in-JS com Styled Components
 * Implementa uma grade de produtos com estilização dinâmica
 */

import { useState } from 'react';
import styled from 'styled-components';
import CardProduto from './components/CardProduto';

/**
 * STYLED COMPONENTS DO APP
 * Componentes estilizados para o layout principal
 */

/**
 * AppContainer - Container principal da aplicação
 * 
 * Decisões estilísticas:
 * - min-height 100vh: ocupa toda a altura da viewport
 * - background gradient: visual moderno e atraente (roxo → violeta)
 * - padding 40px: espaçamento confortável nas bordas
 */
const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Gradiente diagonal de roxo claro para roxo escuro */
  padding: 40px 20px;
`;

/**
 * Titulo - Cabeçalho principal da página
 * 
 * Decisões estilísticas:
 * - text-align center: centraliza o título
 * - color white: contraste com o fundo roxo
 * - font-size 2.5rem: tamanho grande para hierarquia clara
 * - text-shadow: melhora legibilidade sobre o gradiente
 * - margin-bottom 40px: espaçamento antes do conteúdo
 */
const Titulo = styled.h1`
  text-align: center;
  color: white;
  font-size: 2.5rem;
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2); /* Sombra para legibilidade */
`;

/**
 * GridProdutos - Layout responsivo para os cards
 * 
 * Decisões estilísticas:
 * - display grid: layout moderno e flexível
 * - auto-fit + minmax: responsividade automática sem media queries
 * - minmax(280px, 1fr): cards de no mínimo 280px, expandem igualmente
 * - gap 30px: espaçamento generoso entre cards
 * - max-width 1200px: limita largura em telas grandes
 * - margin auto: centraliza o grid horizontalmente
 */
const GridProdutos = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  /* Grid responsivo: ajusta número de colunas automaticamente */
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

function App() {
  /**
   * ESTADO DA APLICAÇÃO
   * 
   * Array de produtos com dados estáticos
   * Cada produto contém:
   * - id: identificador único
   * - nome: nome do produto
   * - preco: valor em reais
   * - adicionado: boolean que controla a estilização do botão
   */
  const [produtos, setProdutos] = useState([
    { id: 1, nome: 'Notebook Gamer', preco: 4599.99, adicionado: false },
    { id: 2, nome: 'Mouse Wireless', preco: 149.90, adicionado: false },
    { id: 3, nome: 'Teclado Mecânico', preco: 389.00, adicionado: false },
    { id: 4, nome: 'Monitor 27"', preco: 1299.99, adicionado: false },
    { id: 5, nome: 'Headset RGB', preco: 299.90, adicionado: false },
    { id: 6, nome: 'Webcam Full HD', preco: 449.00, adicionado: false },
  ]);

  /**
   * HANDLER - Adicionar/Remover do Carrinho
   * 
   * Altera o estado 'adicionado' do produto específico
   * Utiliza imutabilidade (map cria novo array)
   * 
   * @param {number} id - ID do produto a ser alterado
   * 
   * Comportamento:
   * - Inverte o valor de 'adicionado' (toggle)
   * - Isso dispara a mudança de cor do botão (cinza ↔ verde)
   */
  const handleAdicionar = (id) => {
    setProdutos(produtos.map(produto => 
      produto.id === id 
        ? { ...produto, adicionado: !produto.adicionado } // Inverte o estado
        : produto // Mantém outros produtos inalterados
    ));
  };

  return (
    <AppContainer>
      {/* Título da loja com emoji para visual amigável */}
      <Titulo>🛒 Loja de Produtos Tech</Titulo>
      
      {/* Grid responsivo com os cards de produtos */}
      <GridProdutos>
        {/* 
          Mapeia array de produtos para componentes CardProduto
          Cada card recebe suas props específicas e uma função de callback
        */}
        {produtos.map(produto => (
          <CardProduto
            key={produto.id} // Key única para otimização do React
            nome={produto.nome}
            preco={produto.preco}
            adicionado={produto.adicionado} // Prop que controla cor do botão
            onAdicionar={() => handleAdicionar(produto.id)} // Callback específico
          />
        ))}
      </GridProdutos>
    </AppContainer>
  );
}

export default App;
