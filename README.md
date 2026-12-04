# Oliver Painting — Website oficial

Site da **Oliver Painting**, empresa de pintura sediada em Braga, com serviço em todo o Norte de Portugal.

- **Tecnologia:** React 19 · Vite · TypeScript · Tailwind CSS 4 · Motion (animações) · Lucide (ícones)
- **Tipo de site:** estático. O resultado final é apenas HTML, CSS, JavaScript e imagens.
- **Alojamento:** HostGator (alojamento partilhado, Apache). **Não** precisa de Node.js, base de dados nem servidor especial.
- **Formulário de orçamento:** funciona sem servidor — abre o WhatsApp com a mensagem já preparada.

---

## Índice

1. [Instalar o projeto](#1-instalar-o-projeto)
2. [Ver o site no seu computador](#2-ver-o-site-no-seu-computador)
3. [Alterar o número de WhatsApp](#3-alterar-o-número-de-whatsapp)
4. [Alterar os dados da empresa](#4-alterar-os-dados-da-empresa)
5. [Adicionar projetos ao portefólio](#5-adicionar-projetos-ao-portefólio)
6. [Substituir imagens](#6-substituir-imagens)
7. [Editar serviços, menu e textos de SEO](#7-editar-serviços-menu-e-textos-de-seo)
8. [Gerar a versão de produção](#8-gerar-a-versão-de-produção)
9. [Publicar no HostGator](#9-publicar-no-hostgator)
10. [Atualizar o site no futuro](#10-atualizar-o-site-no-futuro)
11. [Estrutura do projeto](#11-estrutura-do-projeto)
12. [O que falta preencher](#12-o-que-falta-preencher)

---

## 1. Instalar o projeto

Só é necessário no seu computador (nunca no HostGator).

1. Instale o **Node.js LTS** (versão 22.18 ou superior) em <https://nodejs.org>.
2. Abra uma janela de terminal (PowerShell) dentro da pasta do projeto.
3. Execute:

```powershell
npm install
```

## 2. Ver o site no seu computador

```powershell
npm run dev
```

Abra o endereço indicado (normalmente <http://localhost:5173>). As alterações aos ficheiros aparecem automaticamente.

## 3. Alterar o número de WhatsApp

Abra **`src/config/business.ts`** e altere o campo `whatsappNumber`:

```ts
whatsappNumber: "351912345678",
```

- Use o formato internacional, **apenas dígitos**: `351` + o número, sem `+`, espaços ou traços.
- Enquanto o número tiver `X`, o formulário mostra um aviso e o botão do WhatsApp não abre.
- Depois de alterar, gere novamente o site (`npm run build`) e volte a publicar.

### Como funciona o formulário de orçamento

1. O cliente preenche o formulário em `/orcamento`.
2. O site valida os campos obrigatórios e mostra mensagens de erro claras.
3. Ao carregar em **"Preparar mensagem no WhatsApp"**, é aberto o endereço
   `https://wa.me/NUMERO?text=MENSAGEM` com a mensagem já escrita.
4. O cliente revê a mensagem e **carrega em Enviar no WhatsApp** — o site nunca envia nada sozinho.
5. Existe também o botão **"Copiar mensagem"**, caso o WhatsApp não abra.

O texto da mensagem está em `src/lib/whatsapp.ts` (função `buildQuoteMessage`).

## 4. Alterar os dados da empresa

Tudo está centralizado em **`src/config/business.ts`**:

| Campo | Para que serve |
| --- | --- |
| `name` | Nome da empresa |
| `whatsappNumber` | Número de WhatsApp (só dígitos) |
| `phone` | Telefone como aparece no site, ex. `"+351 912 345 678"` (vazio = oculto) |
| `email` | Email de contacto (vazio = oculto) |
| `serviceArea` | Texto da área de serviço |
| `city` | Cidade da sede (Braga) |
| `siteUrl` | **Domínio final** do site, ex. `"https://www.oliverpainting.pt"` — usado no Google, sitemap e partilhas |
| `hours` | Horário de funcionamento |
| `social` | Instagram / Facebook (vazio = oculto) |

A lista de localidades servidas está no mesmo ficheiro (`serviceLocations`).

> ⚠️ Confirme o `siteUrl` antes de publicar: deve ser exatamente o domínio onde o site vai ficar.

## 5. Adicionar projetos ao portefólio

Não é preciso base de dados. Os projetos estão em **`src/data/projects.ts`**.

1. Crie uma pasta para as fotografias, por exemplo:
   `public/images/projetos/moradia-gualtar/`
2. Coloque lá as fotos (`.webp` ou `.jpg`, cerca de 1920 px de largura, idealmente abaixo de 400 KB cada).
3. Em `src/data/projects.ts`, copie um projeto existente, cole-o **no início da lista** e altere:

```ts
{
  id: "moradia-gualtar",                 // único, minúsculas, sem espaços nem acentos
  title: "Moradia em Gualtar",
  category: "Residencial",               // Residencial | Comercial | Interiores | Renovações
  location: "Braga",
  description: "Pintura integral de moradia T4, interiores e tetos.",
  scope: ["Pintura de interiores", "Tetos", "Escadas"],   // opcional
  cover: "/images/projetos/moradia-gualtar/capa.webp",
  gallery: [
    "/images/projetos/moradia-gualtar/capa.webp",
    "/images/projetos/moradia-gualtar/sala.webp",
    "/images/projetos/moradia-gualtar/quarto.webp",
  ],
  featured: true,   // true = aparece também na página inicial
  demo: false,      // false = projeto real (aparece no Google)
},
```

4. Quando tiver projetos reais, **apague os projetos com `demo: true`** (são exemplos com imagens de demonstração).
5. Gere o site (`npm run build`) e publique.

Cada projeto fica com a sua própria página, por exemplo `/portfolio/moradia-gualtar`.

> Dica: para converter fotos para WebP pode usar <https://squoosh.app> (gratuito, funciona no navegador).

## 6. Substituir imagens

- As fotografias estão em **`public/images/photos/`**. Cada imagem existe em duas versões:
  `nome-1920.webp` (ecrãs grandes) e `nome-960.webp` (telemóveis). O site escolhe automaticamente.
- Para substituir uma imagem, guarde a nova com **o mesmo nome** (nas duas versões) e volte a gerar o site.
- Se usar só uma versão (ex. `foto.jpg`), também funciona — basta indicar o caminho no ficheiro de dados.
- O logótipo está em `public/images/brand/`. A imagem de partilha nas redes sociais é `og-oliver-painting.jpg` (1200×630).
- Os renders 3D da marca estão em `public/images/3d/`.

As fotografias de demonstração atuais vêm do **Unsplash** (licença gratuita para uso comercial). Os renders 3D foram gerados especificamente para este site. Substitua as fotografias por trabalhos reais assim que possível.

## 7. Editar serviços, menu e textos de SEO

| Ficheiro | Conteúdo |
| --- | --- |
| `src/data/services.ts` | Serviços: título, descrição, vantagens, imagem, destaque na página inicial |
| `src/data/navigation.ts` | Ligações do menu |
| `src/data/seo.ts` | Título e descrição de cada página no Google |
| `src/data/projects.ts` | Portefólio |

## 8. Gerar a versão de produção

```powershell
npm run build
```

O site final é criado na pasta **`dist/`**. No final, o terminal mostra uma lista do que ainda falta preencher (WhatsApp, telefone, etc.).

Para testar a versão final exatamente como no HostGator (incluindo atualizar páginas internas com F5):

```powershell
npm run serve:dist
```

Abra <http://localhost:4174>.

O build gera automaticamente:

- um ficheiro HTML por página (`servicos.html`, `portfolio.html`, …) com título, descrição e dados para o Google;
- `sitemap.xml` e `robots.txt` com o seu domínio;
- `404.html` (página de erro);
- `.htaccess` (endereços limpos, cache, compressão GZIP e cabeçalhos de segurança).

## 9. Publicar no HostGator

> **Importante:** envie **apenas o conteúdo da pasta `dist/`** — nunca o projeto inteiro (`src`, `node_modules`, etc.).
> Não é necessário terminal nem Node.js no HostGator.

1. Execute `npm run build` e depois `npm run zip` no seu computador.
   Isto cria o ficheiro **`oliver-painting-hostgator.zip`** na pasta do projeto, já com todo o conteúdo de `dist/` (incluindo o `.htaccess`).
   - Alternativa manual: abra `dist/`, selecione **todo o conteúdo** e comprima num ZIP. Confirme que o `.htaccess` é incluído
     (no Explorador do Windows: *Ver → Mostrar → Itens ocultos*).
3. Inicie sessão no **HostGator** (Portal do Cliente).
4. Abra o **cPanel**.
5. Abra o **Gestor de Ficheiros** (*File Manager*).
6. Entre na pasta **`public_html`**. (Se existirem ficheiros antigos de outro site, como um `index.html` ou `index.php` por omissão, apague-os ou mova-os para outra pasta.)
7. Clique em **Carregar** (*Upload*) e envie o `oliver-painting-hostgator.zip`.
8. Volte ao `public_html`, clique com o botão direito no ZIP → **Extrair** (*Extract*) para `/public_html`. Depois apague o ZIP.
9. Confirme que o **`index.html` está diretamente dentro de `public_html`** (e não dentro de uma subpasta `dist`).
   Ative *Definições → Mostrar ficheiros ocultos* no Gestor de Ficheiros e confirme que o `.htaccess` também lá está.
10. Ligue o domínio à conta (se ainda não estiver) e ative o **SSL** no cPanel (*SSL/TLS Status* ou *Let's Encrypt / AutoSSL*).
11. Depois de o SSL estar ativo, pode forçar HTTPS: em `public/.htaccess` retire o `#` das duas linhas da secção "Forçar HTTPS", gere de novo e volte a enviar o `.htaccess`.
12. Visite o site e teste todas as páginas: Início, Serviços, Portefólio (e um projeto), Orçamento e Contactos. Atualize (F5) uma página interna para confirmar que não aparece erro.

### Depois de publicar

- Adicione o site ao **Google Search Console** e envie o sitemap: `https://SEU-DOMINIO/sitemap.xml`.
- Crie/atualize o perfil da empresa no **Google Business Profile** (muito importante para pesquisas locais como "pintores em Braga").

## 10. Atualizar o site no futuro

1. Faça as alterações no seu computador (dados, projetos, imagens…).
2. Execute `npm run build` e `npm run zip`.
3. Envie o novo ZIP para o `public_html` e extraia-o (como acima), **substituindo** os ficheiros antigos.
4. Os ficheiros antigos da pasta `public_html/assets/` podem ser apagados antes de enviar os novos (têm nomes diferentes em cada build).

O site nunca precisa de um processo Node.js a correr no servidor.

## 11. Estrutura do projeto

```
public/
  .htaccess              Regras Apache (endereços, cache, GZIP, segurança)
  images/photos/         Fotografias (WebP 1920 + 960)
  images/3d/             Renders 3D da marca
  images/brand/          Logótipo e imagem de partilha
scripts/
  postbuild.mjs          Gera HTML por página, sitemap, robots, 404
  serve-dist.mjs         Servidor local que imita o Apache (teste)
src/
  config/business.ts     ← DADOS DA EMPRESA E WHATSAPP
  data/projects.ts       ← PORTEFÓLIO
  data/services.ts       ← SERVIÇOS
  data/navigation.ts     ← MENU
  data/seo.ts            ← TÍTULOS E DESCRIÇÕES (GOOGLE)
  lib/whatsapp.ts        Mensagem e validação do orçamento
  components/            Cabeçalho, rodapé, botões, animações, 3D
  pages/                 Páginas do site
```

## 12. O que falta preencher

- [ ] Número de WhatsApp (`src/config/business.ts`)
- [ ] Telefone e email
- [ ] Horário de funcionamento
- [ ] Domínio final (`siteUrl`)
- [ ] Redes sociais (opcional)
- [ ] Projetos reais no portefólio (substituir os de demonstração)
- [ ] Fotografias reais de obras da Oliver Painting
