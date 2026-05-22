# Os Carapuças - Associação Cultural, Desportiva e Recreativa de Ervedosa

Website oficial da Associação "Os Carapuças" de Ervedosa.

## Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para interfaces de utilizador
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Biblioteca de animações
- **React Router DOM** - Navegação entre seções

## Paleta de Cores

O design utiliza uma paleta inspirada nas cores do logótipo (verde, amarelo e branco):

- **Verde (Primary)**: Tons de verde para elementos principais
- **Amarelo (Accent)**: Tons de amarelo para destaques
- **Neutro**: Tons de cinza para texto e fundos

## Tipografia

- **Headings**: Merriweather (Serif)
- **Body**: Inter (Sans-serif)

## Estrutura do Projeto

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── AboutSection.jsx
│   ├── EventsSection.jsx
│   ├── GallerySection.jsx
│   └── ContactSection.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Como Executar

1. Instalar as dependências:
```bash
npm install
```

2. Iniciar o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abrir o navegador em `http://localhost:5173`

## Build para Produção

```bash
npm run build
```

Os ficheiros de produção serão gerados na pasta `dist/`.

## Funcionalidades

- ✅ Design responsivo (mobile-first)
- ✅ Navegação suave entre seções
- ✅ Animações de entrada com Framer Motion
- ✅ Galeria de fotos com lightbox
- ✅ Menu hamburger para dispositivos móveis
- ✅ Mapa integrado do Google Maps
- ✅ Acessibilidade (HTML semântico, alt text, contraste de cores)

## Seções

1. **Hero** - Banner principal com call-to-action
2. **Sobre Nós** - História e missão da associação
3. **Próximos Eventos** - Grid de eventos futuros
4. **Galeria** - Galeria de fotos masonry
5. **Contactos** - Informações de contacto e localização

---

© 2026 Os Carapuças - Todos os direitos reservados
