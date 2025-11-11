import styled from 'styled-components';

/**
 * STYLED COMPONENTS
 * Componentes estilizados usando template literals do styled-components
 * Vantagens: escopo isolado, props dinâmicas, sem conflitos de CSS
 */

/**
 * CardContainer - Container principal do card de produto
 * 
 * Decisões estilísticas:
 * - background-color white: contraste com o fundo roxo do App
 * - border-radius 8px: cantos arredondados para visual moderno e amigável
 * - box-shadow suave: cria profundidade e destaca o card do fundo
 * - padding 20px: espaçamento interno confortável para leitura
 * - width 280px: tamanho fixo para manter consistência no grid
 * - flexbox column: organiza elementos verticalmente
 * - gap 12px: espaçamento uniforme entre elementos filhos
 * - transition: animação suave para interações hover
 */
const CardContainer = styled.div`
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); /* Sombra sutil para profundidade */
  padding: 20px;
  width: 280px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  /* Efeito de elevação ao passar o mouse - feedback visual de interatividade */
  &:hover {
    transform: translateY(-4px); /* Levanta o card 4px */
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); /* Aumenta a sombra */
  }
`;

/**
 * NomeProduto - Título do produto
 * 
 * Decisões estilísticas:
 * - h3 semântico: hierarquia adequada de conteúdo
 * - font-size 1.25rem: tamanho equilibrado, legível mas não dominante
 * - font-weight 600: semi-bold para destaque sem ser muito pesado
 * - color #212529: cinza escuro para melhor legibilidade que preto puro
 * - margin 0: remove margem padrão do h3 para controle preciso
 */
const NomeProduto = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #212529;
  margin: 0;
`;

/**
 * Preco - Exibição do preço do produto
 * 
 * Decisões estilísticas:
 * - font-size 1.5rem: maior que o nome para chamar atenção (elemento chave)
 * - font-weight 700: bold para dar proeminência ao valor
 * - color #0d6efd: azul vibrante (cor Bootstrap primary) para destacar
 * - margin 0: remove margem padrão para alinhamento preciso
 */
const Preco = styled.p`
  font-size: 1.5rem;
  font-weight: 700;
  color: #0d6efd; /* Azul que atrai atenção para o preço */
  margin: 0;
`;

/**
 * BotaoAdicionar - Botão de ação principal
 * 
 * ESTILIZAÇÃO DINÂMICA com props:
 * - Usa a prop $adicionado (transient prop - prefixo $ não passa para o DOM)
 * - Estado false (não adicionado): cinza #6c757d
 * - Estado true (adicionado): verde #198754 (sucesso)
 * 
 * Decisões estilísticas:
 * - background-color dinâmico: feedback visual claro do estado
 * - color white: contraste adequado com fundos escuros
 * - border none: visual limpo e moderno
 * - border-radius 4px: cantos levemente arredondados
 * - padding 12px 16px: área de clique confortável
 * - cursor pointer: indica interatividade
 * - transition: animações suaves para mudanças de estado
 */
const BotaoAdicionar = styled.button`
  /* COR DINÂMICA baseada no estado - REQUISITO PRINCIPAL */
  background-color: ${props => props.$adicionado ? '#198754' : '#6c757d'};
  /* Verde (sucesso) quando adicionado, cinza quando não adicionado */
  
  color: white;
  border: none;
  border-radius: 4px;
  padding: 12px 16px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.1s ease;

  /* Hover: escurece a cor atual e aumenta ligeiramente o tamanho */
  &:hover {
    background-color: ${props => props.$adicionado ? '#157347' : '#5c636a'};
    /* Verde mais escuro ou cinza mais escuro conforme o estado */
    transform: scale(1.02); /* Aumenta 2% - feedback sutil */
  }

  /* Active: diminui o botão ao clicar - simula pressão física */
  &:active {
    transform: scale(0.98);
  }

  /* Disabled: indica visualmente que não é clicável */
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * COMPONENTE CARDPRODUTO
 * 
 * Componente funcional que exibe informações de um produto
 * e permite adicionar/remover do carrinho
 * 
 * Props:
 * @param {string} nome - Nome do produto a ser exibido
 * @param {number} preco - Preço em reais (formatado com 2 casas decimais)
 * @param {boolean} adicionado - Estado do produto (no carrinho ou não)
 * @param {function} onAdicionar - Callback executado ao clicar no botão
 * 
 * Estrutura:
 * - CardContainer: wrapper principal com estilo de card
 * - NomeProduto: título do produto
 * - Preco: valor formatado em R$
 * - BotaoAdicionar: botão com estilização dinâmica baseada em 'adicionado'
 */
const CardProduto = ({ nome, preco, adicionado, onAdicionar }) => {
  return (
    <CardContainer>
      {/* Nome do produto - elemento principal de identificação */}
      <NomeProduto>{nome}</NomeProduto>
      
      {/* Preço formatado com 2 casas decimais (padrão brasileiro) */}
      <Preco>R$ {preco.toFixed(2)}</Preco>
      
      {/* 
        Botão com estilização dinâmica - REQUISITO PRINCIPAL
        - Usa $adicionado (transient prop) para não poluir o DOM
        - Muda cor automaticamente: cinza → verde
        - Muda texto: "Adicionar ao carrinho" → "Adicionado ✓"
      */}
      <BotaoAdicionar 
        $adicionado={adicionado}
        onClick={onAdicionar}
      >
        {adicionado ? 'Adicionado ✓' : 'Adicionar ao carrinho'}
      </BotaoAdicionar>
    </CardContainer>
  );
};

export default CardProduto;
