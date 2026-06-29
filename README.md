# Privacidade WhatsApp Web 🛡️

Extensão para Chrome que **borra automaticamente** as conversas, contatos, fotos e mensagens do WhatsApp Web. Feita para gravar vídeos/aulas sem expor sua privacidade — você não precisa mais censurar na edição.

## O que ela borra

- 📋 Lista de conversas (nomes, prévias de mensagem e fotos de perfil)
- 👤 Cabeçalho da conversa aberta (nome, foto e "visto por último")
- 💬 Todas as mensagens da conversa aberta
- ℹ️ Painel de informações do contato

A interface (botões, busca, menus) continua **funcionando normalmente** — só o conteúdo sensível fica desfocado.

## Como instalar

1. Abra o Chrome e vá em `chrome://extensions`
2. Ative o **Modo do desenvolvedor** (canto superior direito)
3. Clique em **Carregar sem compactação** (*Load unpacked*)
4. Selecione esta pasta (`privacidade-web`)
5. Abra o [web.whatsapp.com](https://web.whatsapp.com) — já abre borrado ✅

## Como usar

- Clique no ícone 🛡️ da extensão para abrir o painel:
  - **Modo privacidade**: liga/desliga o desfoque
  - **Intensidade do desfoque**: ajusta de 2px a 20px
  - **Revelar ao passar o mouse**: mostra só o item sob o cursor (útil pra navegar sem desligar tudo)
- **Atalho rápido:** `Alt` + `Shift` + `P` liga/desliga sem abrir o popup.

> Por segurança, a extensão **já começa ligada** toda vez que o WhatsApp abre, então você nunca grava sem querer com as mensagens à mostra.

## Observação técnica

O WhatsApp Web muda os nomes das classes de tempos em tempos. A extensão usa
seletores estáveis (`data-testid`, `#pane-side`, `#main`, `.message-in/out`).
Se em alguma atualização algo deixar de borrar, é só ajustar os seletores em
`styles.css`.
