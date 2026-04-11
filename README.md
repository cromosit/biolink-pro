# BioLink Pro — CROMOS IT

Pagina "Link na Bio" gerenciavel para o Instagram da CROMOS IT.  
Single-file, white-label, com autenticacao Firebase (Google + Email).

---

## Estrutura do projeto

```
BioLink Pro/
├── iniciar.bat          ← Inicia o servidor (duplo clique aqui)
├── instalar.bat         ← Instala dependencias (so na 1a vez)
├── verificar.bat        ← Verifica se tudo esta OK
├── iniciar-porta.bat    ← Inicia em porta customizada
├── server.js            ← Servidor Node.js / Express
├── package.json         ← Dependencias do projeto
├── .gitignore           ← Arquivos ignorados pelo Git
├── README.md            ← Este arquivo
└── public/
    └── index.html       ← A pagina principal (edite aqui)
```

---

## Primeiro uso (so na primeira vez)

**1.** Instale o Node.js: https://nodejs.org (versao LTS)

**2.** Abra a pasta do projeto e execute:
```
instalar.bat
```

**3.** Depois execute:
```
iniciar.bat
```

**4.** Acesse no navegador: http://localhost:3000

---

## Uso diario

Apenas execute `iniciar.bat` — o navegador abre automaticamente.

---

## Configurar Firebase (autenticacao real)

1. Acesse https://console.firebase.google.com
2. Crie um projeto → Adicionar app Web
3. Ative Authentication → Google e Email/senha
4. Copie as configs e cole em `public/index.html`:

```javascript
const FIREBASE_CONFIG = {
  apiKey:            "SUA_API_KEY",
  authDomain:        "SEU_PROJETO.firebaseapp.com",
  projectId:         "SEU_PROJETO",
  storageBucket:     "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_ID",
  appId:             "SEU_APP_ID"
};
```

5. Adicione os emails autorizados:

```javascript
const ADMIN_EMAILS = [
  'treinamentos@cromosit.com.br',
  'seu@email.com',
];
```

> Sem Firebase configurado, a pagina funciona em **modo demo**.

---

## Publicar no Instagram

1. Hospede a pasta `public/` em qualquer servico:
   - **Vercel**: vercel.com (gratis, recomendado)
   - **Netlify**: app.netlify.com/drop (gratis)
   - **GitHub Pages**: github.com

2. Copie a URL gerada (ex: `cromosit-bio.vercel.app`)

3. Cole na bio do Instagram @cromosit

---

## Usar dentro do cromosit.com

No painel da plataforma, edite a pagina "Bio" e cole:

```html
<iframe src="https://SUA-URL.vercel.app"
  style="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:99999">
</iframe>
```

---

## Funcionalidades

| Recurso | Visitante | Admin |
|---|:---:|:---:|
| Ver links e abrir URLs | Sim | Sim |
| Ver posts e abrir Instagram | Sim | Sim |
| Adicionar / editar / excluir links | Nao | Sim |
| Adicionar / editar / excluir posts | Nao | Sim |
| Upload de imagem (avatar, icone, post) | Nao | Sim |
| Editar bio / badge | Nao | Sim |
| Trocar tema de cores | Nao | Sim |
| Login Google ou Email | — | Sim |

---

## Modo Admin

Clique no icone de pessoa no canto inferior direito:
- Entrar com Google (recomendado)
- Ou com email + senha

---

## Senha padrao (modo demo, sem Firebase)

O botao "Entrar com Google" entra em modo demo automaticamente.

---

## Tecnologia

- Node.js + Express (servidor local)
- HTML5 + CSS3 + JavaScript ES6 (frontend)
- Firebase Auth (autenticacao)
- SVG icons inline (sem emojis)

---

**CROMOS IT** · Consultoria e Treinamentos SAP  
cromosit.com.br · treinamentos@cromosit.com.br · +55 41 9506-5028
