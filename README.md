# Ma### Principais Funcionalidades

- **🗺️ Mapa Interativo Moderno**: Interface de mapa responsiva usando MapLibre GL JS para renderização de alta performance
- **🌍 Múltiplos Provedores de Mapas**: Escolha entre MapLibre GL (gratuito) e Google Maps (requer API Key)
- **📍 Geolocalização**: Localização automática do usuário
- **🔍 Busca de Endereços Avançada**: Sistema inteligente com múltiplos provedores (Nominatim + Photon) para dados sempre atualizados
- **✅ Verificação de Endereços**: Validação automática de endereços existentes com sugestões de correção
- **📌 Marcadores Customizáveis**: Adicione, edite e remova marcadores no mapa
- **🛣️ Visualização de Rotas**: Cálculo e exibição de rotas entre pontos
- **🎨 Múltiplos Estilos de Mapa**: Escolha entre diferentes estilos visuais (ruas, satélite, escuro, terreno)
- **📊 Status dos Provedores**: Monitoramento em tempo real da qualidade dos serviços de geocoding
- **📱 Design Responsivo**: Interface adaptada para desktop e dispositivos móveistivo com Geolocalização

Um aplicativo web moderno construído com Next.js que oferece funcionalidades avançadas de mapeamento interativo com geolocalização, marcadores personalizados e traçado de rotas.

## 🚀 Características

- **Mapa Interativo Moderno**: Interface de mapa com MapLibre GL e múltiplos estilos
- **Geolocalização**: Detecção automática da localização do usuário  
- **Busca por Endereço**: Pesquise e adicione marcadores usando endereços em linguagem natural
- **Marcadores Personalizados**: Adicione, visualize e remova marcadores no mapa
- **Entrada Dupla**: Adicione marcadores por endereço ou coordenadas geográficas
- **Traçado de Rotas**: Crie rotas entre marcadores com visualização em tempo real
- **Estilos de Mapa Múltiplos**: Ruas, Satélite, Escuro e Terreno
- **Controles de Navegação**: Zoom in/out, ajuste de visualização e navegação suave
- **Interface Moderna**: Design limpo e intuitivo com Tailwind CSS
- **Atomic Design**: Arquitetura de componentes bem estruturada

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Next.js 15**: Framework React com App Router
- **TypeScript**: Tipagem estática para maior robustez
- **Tailwind CSS**: Framework CSS utilitário para styling
- **React 18**: Biblioteca de interface do usuário

### Mapas e Geocoding
- **MapLibre GL JS**: Biblioteca moderna de mapas vetoriais open-source (gratuita)
- **Google Maps**: Mapas premium do Google (requer API Key)
- **React Map GL**: Componentes React para MapLibre/Mapbox GL
- **Múltiplos Provedores**: CartoDB, Esri, Stamen para diferentes estilos
- **Geocoding Avançado**: Nominatim (OpenStreetMap) + Photon para maior precisão
- **Verificação de Dados**: Sistema de validação automática de endereços
- **Fallback Inteligente**: Múltiplos provedores garantem dados sempre disponíveis

### Arquitetura
- **Atomic Design**: Organização de componentes (atoms, molecules, organisms, templates)
- **Custom Hooks**: Lógica reutilizável para geolocalização e dados do mapa
- **Clean Code**: Práticas de código limpo e manutenível

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/            # Componentes organizados por Atomic Design
│   ├── atoms/            # Componentes básicos (Button, Input, Icon)
│   ├── molecules/        # Combinações de atoms (MarkerForm, MapControls, AddressSearch, MapStyleSelector, GeocodingStatus, MapProviderSelector)
│   ├── organisms/        # Componentes complexos (MapView, GoogleMapView, Sidebar)
│   └── templates/        # Templates de página (MapTemplate)
├── hooks/                # Custom hooks
│   ├── useGeolocation.ts # Hook para geolocalização
│   └── useMapData.ts     # Hook para gerenciar dados do mapa
├── types/                # Tipos e interfaces TypeScript
│   └── map.ts            # Tipos relacionados ao mapa
└── utils/                # Funções utilitárias
    ├── mapUtils.ts       # Utilitários para cálculos de mapa
    ├── geocoding.ts      # Funções de busca de endereços
    └── mapStyles.ts      # Definições de estilos de mapa
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm, yarn, pnpm ou bun

### Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd interative-map-with-geolocation
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Execute o ambiente de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. (Opcional) Configure o Google Maps:
```bash
# Copie o arquivo de exemplo
cp .env.example .env.local

# Edite o arquivo .env.local e adicione sua API Key do Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=sua_chave_aqui
```

### 🗺️ Configuração do Google Maps (Opcional)

O projeto suporta Google Maps como provedor adicional de mapas. Para ativar:

1. **Obtenha uma API Key**:
   - Acesse [Google Cloud Console](https://console.cloud.google.com/)
   - Crie um projeto ou selecione um existente
   - Ative a **Maps JavaScript API**
   - Crie uma **API Key** nas credenciais

2. **Configure a API Key**:
   ```bash
   # No arquivo .env.local
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyC...
   ```

3. **Configure Restrições** (Recomendado):
   - **Websites**: `localhost:3000`, `yourdomain.com`
   - **APIs**: Maps JavaScript API, Places API, Geocoding API

4. **Reinicie o servidor**:
   ```bash
   npm run dev
   ```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

### Build para Produção

```bash
npm run build
npm run start
```

## 📱 Como Usar

### Navegação Básica
- **Zoom**: Use os botões + e - ou a roda do mouse
- **Pan**: Clique e arraste o mapa
- **Minha Localização**: Clique no botão de localização para centralizar no sua posição

### Gerenciamento de Marcadores
1. **Adicionar Marcador por Endereço** (Padrão): 
   - Digite um endereço na caixa de busca (ex: "Avenida Paulista, São Paulo")
   - Aguarde aparecer as sugestões de endereços
   - Clique no endereço desejado para selecionar
   - O título será preenchido automaticamente, mas pode ser editado
   - Adicione uma descrição opcional
   - Clique em "Adicionar Marcador"

2. **Adicionar Marcador por Coordenadas**: 
   - Clique no botão "Coordenadas" para alternar o modo
   - Preencha o título, descrição (opcional) e coordenadas latitude/longitude
   - Clique em "Adicionar Marcador"

3. **Visualizar Marcador**: 
   - Clique em qualquer marcador no mapa para ver detalhes
   - Use a lista na sidebar para navegar pelos marcadores

4. **Remover Marcador**: 
   - Clique no ícone X na lista de marcadores

### Criação de Rotas
1. Selecione um marcador clicando nele na lista
2. Clique em outro marcador para criar uma rota entre eles
3. A rota será exibida no mapa como uma linha azul

### Controles Avançados
- **Ajustar Visualização**: Ajusta o zoom para mostrar todos os marcadores
- **Limpar Tudo**: Remove todos os marcadores e rotas do mapa

## 🎨 Componentes

### Atoms (Componentes Básicos)
- `Button`: Botão customizável com variantes
- `Input`: Campo de entrada com validação
- `Icon`: Ícones SVG reutilizáveis

### Molecules (Combinações)
- `MarkerForm`: Formulário para adicionar marcadores com busca por endereço
- `AddressSearch`: Componente de busca de endereços com autocomplete  
- `MapControls`: Controles de navegação do mapa
- `MarkerList`: Lista de marcadores com ações

### Organisms (Complexos)
- `MapView`: Componente principal do mapa
- `Sidebar`: Barra lateral com todos os controles

### Templates
- `MapTemplate`: Template principal que combina todos os componentes

## 🔧 Funcionalidades Técnicas

### Geolocalização
- Detecção automática da posição do usuário
- Tratamento de erros de permissão
- Fallback para coordenadas padrão (São Paulo)

### Geocoding e Busca
- Integração com API Nominatim (OpenStreetMap)
- Busca em tempo real com debounce
- Autocomplete com múltiplas sugestões
- Conversão automática de endereço para coordenadas
### Cálculos de Mapa
- Cálculo de distância entre pontos usando fórmula de Haversine
- Ajuste automático de bounds para múltiplos marcadores
- Centralização inteligente do mapa

### Performance
- Carregamento lazy do componente de mapa
- Memoização de componentes pesados
- Renderização server-side quando possível

## 🌟 Próximas Funcionalidades

- [ ] Busca reversa (coordenadas para endereço)
- [ ] Histórico de buscas de endereços
- [ ] Importação/exportação de marcadores
- [ ] Diferentes tipos de marcadores
- [ ] Clusters de marcadores para muitos pontos
- [ ] Rotas com múltiplos waypoints
- [ ] Integração com APIs de routing (ex: GraphHopper)
- [ ] Modo escuro
- [ ] Medição de distâncias
- [ ] Filtros de busca por categoria

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor, siga os padrões de código estabelecidos e adicione testes para novas funcionalidades.

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request
