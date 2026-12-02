# Flor & Pétala

Landing page responsiva para um atelier floral, criada com React e Vite. O site apresenta o atelier e seu catálogo de flores, permite filtrar produtos e montar um pedido para continuar pelo WhatsApp.

## Tecnologias

- React 18
- Vite 6
- JavaScript com módulos ES
- CSS por componente e estilos globais

## Requisitos

- Node.js 18 ou superior
- npm

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o servidor local:

```bash
npm run dev
```

Para gerar e pré-visualizar a versão de produção:

```bash
npm run build
npm run preview
```

## Funcionalidades

- Apresentação do atelier, do processo artesanal e das opções de encomenda.
- Catálogo de buquês, arranjos, plantas e presentes.
- Filtros interativos por categoria.
- Pedido com itens e quantidades, resumo do subtotal e mensagem preparada para o WhatsApp.
- Formulário de contato que prepara uma mensagem com os dados informados.
- Navegação adaptada para telas pequenas.

## Organização do código

```text
src/
├── components/       # Seções, cartões, cabeçalho, pedido e rodapé
├── data/             # Produtos e categorias do catálogo
├── hooks/            # Lógica reutilizável do pedido
├── styles/           # Estilos globais e tokens visuais
├── utils/            # Formatação e funções auxiliares
├── App.jsx           # Composição principal da página
└── main.jsx          # Inicialização do React
```

Os estilos específicos de cada componente ficam junto dele para facilitar alterações e manutenção.

## Personalização

- Edite nomes, descrições, preços, categorias e fotos em `src/data/products.js`.
- Atualize os dados de atendimento e opções do formulário em `src/components/ContactSection.jsx`.
- Configure o número comercial nos links `wa.me` de `src/components/CartDrawer.jsx` e `src/components/ContactSection.jsx` antes de usar em produção. Sem um número configurado, o WhatsApp abre uma conversa com a mensagem pronta para o visitante selecionar o destinatário.
- Imagens e fontes externas precisam de conexão com a internet.

## Verificação

```bash
npm run build
```

