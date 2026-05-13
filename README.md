# 🚗 Site Íkaro Despachante Veicular - VERSÃO OTIMIZADA

Um site profissional, moderno e **TOTALMENTE INTUITIVO** para o despachante veicular **Íkaro**, com design responsivo em tema cinzento elegante e animações suaves.

## ✨ NOVIDADES DESTA VERSÃO

✅ **Interface Ultra Intuitiva** - Navegação clara e objetiva  
✅ **Animações Profissionais** - Transições suaves e agradáveis  
✅ **Performance Otimizada** - Carregamento rápido  
✅ **Interatividade Máxima** - Feedback visual em todas as ações  
✅ **Logo Profissional** - Integrada perfeitamente  
✅ **Botões de Contato Destacados** - Fácil acesso ao WhatsApp, Instagram e Ligar  
✅ **Stats Inspiradores** - Exibição de números de clientes satisfeitos  
✅ **Design Corporativo** - Cinzento com destaque em azul

## 📋 Características

✅ **Design Profissional** - Layout moderno e elegante em tons de cinza
✅ **Responsivo** - Funciona perfeitamente em celulares, tablets e desktops
✅ **Rápido** - Otimizado para performance
✅ **Integração Social** - Botões diretos para WhatsApp e Instagram
✅ **Mapa Interativo** - Google Maps integrado
✅ **Animações Suaves** - Transições e efeitos visuais agradáveis
✅ **SEO Otimizado** - Pronto para buscadores

---

## 📁 Estrutura de Arquivos

```
Projeto extenção/
├── index.html          # Página principal (HTML)
├── styles.css          # Estilos e design responsivo (CSS)
├── script.js           # Interatividade e funcionalidades (JavaScript)
├── logo.png            # 🎯 COLE A LOGO AQUI (ESSENCIAL)
├── sobre.jpg           # Imagem da seção "Sobre" (Opcional)
├── README.md           # Documentação completa
├── GUIA_RAPIDO.txt     # Guia rápido de uso
└── .gitattributes      # Configuração Git
```

---

## 🎨 Cores Utilizadas

O site segue a paleta de cores cinzenta conforme solicitado:

```
- Cinza Principal: #2c2c2c
- Cinza Secundário: #4a4a4a
- Cinza Claro: #8a8a8a
- Cinza Muito Claro: #d4d4d4
- Cinza Leve: #f5f5f5
- Azul Destaque: #0099ff
```

---

## 🎯 IMPORTANTE: ADICIONAR A LOGO

A logo que você enviou é **profissional e moderna**! 

### ✅ Como adicionar:

1. **Salve a imagem da logo:**
   - Coloque a imagem com exatamente este nome: `logo.pg`
   - Na mesma pasta que `index.html`

2. **Características da logo:**
   - Design moderno com "ID" e "ÍKARO DESPACHANTE"
   - Fundo cinzento (perfeito para o tema do site)
   - Ponto azul que combina com o destaque do site
   - Estilo corporativo e profissional

3. **Resultado:**
   - A logo aparecerá automaticamente no topo do site
   - Com efeito hover (aumenta ao passar o mouse)
   - Sombra sutil e elegante

---

1. **Preparar a imagem**:
   - Tamanho recomendado: 500x500px ou maior
   - Formato: PNG com fundo transparente (recomendado)
   - Pode ser JPG também

2. **Salvar na pasta do projeto**:
   - Coloque a imagem com o nome `logo.png` na mesma pasta que `index.html`
   - Se usar outro nome, edite o `index.html` linha 19:
     ```html
     <img src="logo.png" alt="Logo Íkaro" class="logo">
     ```

3. **Substituir o caminho**:
   - Se a logo tiver outro nome: `logo.jpg`, `ikaro-logo.png`, etc.
   - Altere apenas o nome do arquivo no `src=""`

---

## 📸 Adicionar Imagem na Seção "Sobre"

1. Prepare uma imagem do local ou de você
2. Salve como `sobre.jpg` na mesma pasta
3. Se usar outro nome, edite o `index.html` linha 177:
   ```html
   <img src="sobre.jpg" alt="Sobre Íkaro" class="img-responsive">
   ```

---

## 📞 Dados de Contato (Já Configurados)

- **Nome**: Íkaro
- **Endereço**: R. Prof. Arnaud Cabral, 69 - Sobre loja - Nazareth, Vitória - ES, 29041-265
- **Telefone**: (27) 99203-0142
- **WhatsApp**: Configurado para abrir conversação direta
- **Instagram**: Deixe o link para adicionar seu perfil

### Adicionar seu Instagram

1. Abra `index.html`
2. Procure por `https://instagram.com` (aproximadamente linha 261)
3. Substitua por seu link do Instagram:
   ```html
   <a href="https://instagram.com/seu_usuario" target="_blank"
   ```

---

## 🚀 COMO EXECUTAR (3 OPÇÕES)

### ✅ OPÇÃO 1: Mais Fácil (Recomendado)
1. Duplo clique em `index.html`
2. O site abre no navegador automaticamente
3. Pronto! Aproveite!

### ✅ OPÇÃO 2: Com Servidor Local
**Python:**
```bash
cd "Projeto extenção"
python -m http.server 8000
```
Acesse: `http://localhost:8000`

**Node.js:**
```bash
npx http-server
```

### ✅ OPÇÃO 3: VSCode + Live Server
1. Instale a extensão "Live Server"
2. Clique direito em `index.html`
3. Selecione "Open with Live Server"
4. Página abre com reload automático

---

## 🎯 Funcionalidades Principais

### 1. **Navegação Fixa (Sticky)**
- Menu permanece no topo ao rolar a página
- Links suaves com scroll automático

### 2. **Menu Mobile**
- Responsivo para telas pequenas
- Menu hambúrguer (≡) aparece em celulares

### 3. **Seções**

#### Home (Hero)
- Título chamativo
- Dois botões de ação
- Background degradado

#### Serviços
- 6 cards com serviços oferecidos
- Animações ao passar o mouse
- Grid responsivo

#### Sobre
- Informações sobre a empresa
- Lista de diferenciais
- Espaço para imagem

#### Contato
- Informações de endereço
- Telefone
- Horário de funcionamento
- **3 Botões de Ação:**
  - 💬 WhatsApp (abre conversa direta)
  - 📷 Instagram (leva ao perfil)
  - ☎️ Ligar (abre discador do celular)
- Mapa do Google integrado

#### Rodapé (Footer)
- Links rápidos
- Redes sociais
- Informações de contato

---

## 🔧 Personalizações Possíveis

### Mudar Cores
Edite `styles.css` e procure por `:root`:
```css
:root {
    --primary-gray: #2c2c2c;      /* Cinza principal */
    --accent-color: #0099ff;      /* Azul destaque */
    /* ... outras cores */
}
```

### Adicionar Mais Serviços
Em `index.html`, copie um `servico-card` dentro de `servicos-grid`:
```html
<div class="servico-card">
    <div class="servico-icon">🆕</div>
    <h3>Novo Serviço</h3>
    <p>Descrição do novo serviço...</p>
</div>
```

### Mudar Textos
Edite diretamente no `index.html` os textos que aparecem

### Adicionar Email de Contato
Mude a linha no rodapé:
```html
Email: contato@ikaro.com.br
```

---

## 📧 Links de Contato Automáticos

Os botões já estão configurados para:

**WhatsApp:**
```
https://wa.me/5527992030142?text=Olá%20Íkaro!
```

**Telefone:**
```
tel:+5527992030142
```

---

## 🌐 Hospedar o Site

### Opções Gratuitas:
1. **GitHub Pages** - Grátis, simples, integrado com Git
2. **Netlify** - Grátis, fácil drag-and-drop
3. **Vercel** - Grátis para projetos estáticos
4. **000WebHost** - Hospedagem gratuita com domínio

### Opções Pagas:
1. **Hostinger** - Barato e confiável (~R$ 15/mês)
2. **Bluehost** - Popular e bem avaliado
3. **HostGator** - Bom custo-benefício

---

## ✅ Checklist Antes de Publicar

- [ ] Logo adicionada em `logo.png`
- [ ] Instagram configurado com seu link
- [ ] Imagem "Sobre" adicionada (opcional)
- [ ] Todos os dados de contato verificados
- [ ] Site testado em celular
- [ ] Links de WhatsApp testados
- [ ] Mapa carregando corretamente
- [ ] Todos os textos revisados

---

## 🎓 Dicas Importantes

1. **Backup**: Mantenha cópia de seus arquivos
2. **Testes**: Teste em diferentes navegadores:
   - Chrome, Firefox, Safari, Edge
3. **Mobile**: Sempre teste em celular antes de publicar
4. **Performance**: Comprima as imagens (use tinypng.com)
5. **SEO**: Mantenha conteúdo relevante e atualizado

---

## 🐛 Solução de Problemas

### A logo não aparece
- Verifique se `logo.png` está na mesma pasta que `index.html`
- Tente refresh da página (Ctrl+F5)
- Verifique o nome exato do arquivo

### O mapa não carrega
- Verifique sua conexão com internet
- O mapa precisa de internet para funcionar
- Pode haver limite de requisições do Google Maps

### Menu não abre em mobile
- Limpe cache do navegador
- Teste em outro navegador
- Verifique se `script.js` está carregando

### Links de WhatsApp não abrem
- Verifique se tem WhatsApp instalado
- Em desktop, testa em celular
- Confirme o número de telefone

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a seção "Solução de Problemas"
2. Consulte a documentação do seu hospedador
3. Tente um navegador diferente

---

## 📄 Licença

Este site foi criado especificamente para **Íkaro Despachante Veicular**.
Todos os direitos reservados.

---

**Versão**: 1.0
**Data**: Maio de 2026
**Status**: ✅ Pronto para uso

---

## 🎉 Próximas Melhorias Sugeridas

1. Adicionar formulário de contato com envio por email
2. Integrar um sistema de agendamento
3. Adicionar blog com dicas sobre procedimentos
4. Criar galeria de fotos
5. Implementar chat online
6. Adicionar sistema de avaliações/depoimentos

---

**Desenvolvido com ❤️ para Íkaro Despachante Veicular**
