const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  Table, TableRow, TableCell, WidthType, AlignmentType,
  BorderStyle, ShadingType, PageBreak, Header, Footer,
  PageNumber, NumberFormat, UnderlineType, VerticalAlign,
  PageOrientation
} = require('docx');
const fs = require('fs');
const path = require('path');

// ══════ CORES ══════
const RED   = 'C8232C';
const DARK  = '1a1a1e';
const GRAY  = '3D3D3D';
const LGRAY = 'f5f5f5';
const WHITE = 'FFFFFF';
const BLACK = '1a1a1e';

// ══════ HELPERS ══════
const bold = (text, size=22, color=BLACK) => new TextRun({ text, bold:true, size, color });
const normal = (text, size=20, color='444444') => new TextRun({ text, size, color });
const red = (text, size=22) => new TextRun({ text, bold:true, size, color:RED });
const br = () => new Paragraph({});
const line = () => new Paragraph({ text: '─'.repeat(80), style:'line' });

function heading1(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold:true, size:40, color:RED, font:'Calibri' })],
    spacing: { before:480, after:200 },
  });
}
function heading2(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold:true, size:28, color:DARK, font:'Calibri' })],
    spacing: { before:360, after:160 },
    border: { bottom: { color:RED, size:4, space:4, style:BorderStyle.SINGLE } }
  });
}
function heading3(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold:true, size:24, color:GRAY, font:'Calibri' })],
    spacing: { before:240, after:100 },
  });
}
function para(text, opts={}) {
  return new Paragraph({
    children: [new TextRun({ text, size: opts.size||20, color: opts.color||'444444', bold: opts.bold||false })],
    spacing: { before:80, after:80 },
    indent: opts.indent ? { left: 360 } : undefined,
  });
}
function bullet(text, level=0) {
  return new Paragraph({
    children: [new TextRun({ text, size:20, color:'444444' })],
    bullet: { level },
    spacing: { before:60, after:60 },
  });
}
function highlight(text) {
  return new Paragraph({
    children: [
      new TextRun({ text: '  ' + text + '  ', bold:true, size:20, color:WHITE, highlight:'none' })
    ],
    shading: { type:ShadingType.SOLID, color:RED, fill:RED },
    spacing: { before:120, after:120 },
    indent: { left:0 },
  });
}

// ══════ TABELA DE PREÇOS ══════
function plansTable() {
  const headerCell = (text) => new TableCell({
    children: [new Paragraph({
      children: [new TextRun({ text, bold:true, size:20, color:WHITE })],
      alignment: AlignmentType.CENTER,
    })],
    shading: { type:ShadingType.SOLID, color:RED, fill:RED },
    verticalAlign: VerticalAlign.CENTER,
    margins: { top:100, bottom:100, left:120, right:120 },
  });
  const cell = (text, shade=false, bold_=false) => new TableCell({
    children: [new Paragraph({
      children: [new TextRun({ text, size:18, color: bold_ ? RED : '333333', bold: bold_ })],
      alignment: AlignmentType.CENTER,
    })],
    shading: shade ? { type:ShadingType.SOLID, color:LGRAY, fill:LGRAY } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    margins: { top:80, bottom:80, left:100, right:100 },
  });

  return new Table({
    width: { size:100, type:WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          headerCell('Plano'),
          headerCell('Preço/mês'),
          headerCell('Domínio'),
          headerCell('Links'),
          headerCell('Posts'),
          headerCell('Suporte'),
        ],
        tableHeader: true,
      }),
      new TableRow({ children: [
        cell('🚀 Starter', true, true),
        cell('R$ 49', true, false),
        cell('nome.bio.cromosit.com', true),
        cell('Até 6', true),
        cell('Até 9', true),
        cell('E-mail', true),
      ]}),
      new TableRow({ children: [
        cell('⚡ Pro', false, true),
        cell('R$ 99', false, false),
        cell('nome.bio.cromosit.com', false),
        cell('Ilimitado', false),
        cell('Ilimitado', false),
        cell('WhatsApp', false),
      ]}),
      new TableRow({ children: [
        cell('👑 Premium', true, true),
        cell('R$ 199', true, false),
        cell('Domínio próprio do cliente', true),
        cell('Ilimitado', true),
        cell('Ilimitado', true),
        cell('Prioritário', true),
      ]}),
      new TableRow({ children: [
        cell('🏢 Agência', false, true),
        cell('R$ 399', false, false),
        cell('Múltiplos domínios', false),
        cell('Ilimitado', false),
        cell('Ilimitado', false),
        cell('Dedicado', false),
      ]}),
    ],
  });
}

// ══════ TABELA PASSO A PASSO ══════
function stepsTable() {
  const hc = (t) => new TableCell({
    children:[new Paragraph({ children:[new TextRun({text:t,bold:true,size:20,color:WHITE})], alignment:AlignmentType.CENTER })],
    shading:{type:ShadingType.SOLID,color:GRAY,fill:GRAY},
    margins:{top:80,bottom:80,left:100,right:100},
    verticalAlign:VerticalAlign.CENTER,
  });
  const tc = (t, shade=false) => new TableCell({
    children:[new Paragraph({ children:[new TextRun({text:t,size:18,color:'333333'})], alignment:AlignmentType.LEFT })],
    shading: shade ? {type:ShadingType.SOLID,color:LGRAY,fill:LGRAY} : undefined,
    margins:{top:60,bottom:60,left:120,right:60},
    verticalAlign:VerticalAlign.CENTER,
  });

  return new Table({
    width:{size:100,type:WidthType.PERCENTAGE},
    rows:[
      new TableRow({ children:[hc('Passo'), hc('O que fazer'), hc('Tempo estimado')], tableHeader:true }),
      new TableRow({ children:[tc('1',true), tc('Contato e briefing do cliente — nome, cores, links, Instagram',true), tc('30 min',true)] }),
      new TableRow({ children:[tc('2'), tc('Copiar o projeto BioLink Pro e personalizar dados/cores'), tc('30 min')] }),
      new TableRow({ children:[tc('3',true), tc('Deploy no Cloudflare Workers (arrastar arquivo)',true), tc('5 min',true)] }),
      new TableRow({ children:[tc('4'), tc('Adicionar subdomínio nome.bio.cromosit.com no Cloudflare'), tc('2 min')] }),
      new TableRow({ children:[tc('5',true), tc('Configurar Firebase — adicionar domínio nos autorizados',true), tc('5 min',true)] }),
      new TableRow({ children:[tc('6'), tc('Entrar como admin e configurar conteúdo do cliente'), tc('20 min')] }),
      new TableRow({ children:[tc('7',true), tc('Enviar login admin e URL para o cliente colocar na bio',true), tc('5 min',true)] }),
      new TableRow({ children:[tc('TOTAL'), tc('Do zero ao link na bio do Instagram funcionando'), tc('~1h 37min')] }),
    ],
  });
}

// ══════ TABELA COMPARATIVA ══════
function compareTable() {
  const hc=(t)=>new TableCell({
    children:[new Paragraph({children:[new TextRun({text:t,bold:true,size:18,color:WHITE})],alignment:AlignmentType.CENTER})],
    shading:{type:ShadingType.SOLID,color:RED,fill:RED},
    margins:{top:80,bottom:80,left:80,right:80},
    verticalAlign:VerticalAlign.CENTER,
  });
  const tc=(t,shade=false,color='333333')=>new TableCell({
    children:[new Paragraph({children:[new TextRun({text:t,size:18,color})],alignment:AlignmentType.CENTER})],
    shading:shade?{type:ShadingType.SOLID,color:LGRAY,fill:LGRAY}:undefined,
    margins:{top:60,bottom:60,left:80,right:80},
    verticalAlign:VerticalAlign.CENTER,
  });

  return new Table({
    width:{size:100,type:WidthType.PERCENTAGE},
    rows:[
      new TableRow({children:[hc('Critério'), hc('Linktree'), hc('Beacons'), hc('BioLink Pro (CROMOS IT)')], tableHeader:true}),
      new TableRow({children:[tc('Preço',true), tc('$8–$24/mês',true), tc('$10/mês +9% vendas',true), tc('R$49–R$199/mês',true,RED)]}),
      new TableRow({children:[tc('Domínio próprio'), tc('✅ Plano pago'), tc('✅ Plano pago'), tc('✅ Todos os planos',false,RED)]}),
      new TableRow({children:[tc('Em Português',true), tc('❌',true), tc('❌',true), tc('✅ 100%',true,RED)]}),
      new TableRow({children:[tc('Suporte Brasil'), tc('❌'), tc('❌'), tc('✅ WhatsApp',false,RED)]}),
      new TableRow({children:[tc('Personalização visual',true), tc('Limitada',true), tc('Média',true), tc('✅ Total',true,RED)]}),
      new TableRow({children:[tc('Dado no Brasil'), tc('EUA'), tc('EUA'), tc('✅ Firebase BR',false,RED)]}),
    ],
  });
}

// ══════ MONTAGEM DO DOCUMENTO ══════
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font:'Calibri', size:20, color:'333333' },
      },
    },
  },
  sections: [{
    properties: {},
    headers: {
      default: new Header({
        children: [new Paragraph({
          children: [
            new TextRun({text:'CROMOS IT  ', bold:true, size:18, color:RED}),
            new TextRun({text:'|  BioLink Pro — Guia Comercial', size:18, color:'888888'}),
          ],
          border:{bottom:{color:'dddddd',size:2,space:4,style:BorderStyle.SINGLE}},
          spacing:{after:120},
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          children: [
            new TextRun({text:'bio.cromosit.com  |  ', size:16, color:'888888'}),
            new TextRun({text:'Confidencial — uso interno CROMOS IT', size:16, color:'aaaaaa'}),
          ],
          alignment:AlignmentType.CENTER,
          border:{top:{color:'dddddd',size:2,space:4,style:BorderStyle.SINGLE}},
        })],
      }),
    },
    children: [
      // ══════ CAPA ══════
      br(), br(), br(),
      new Paragraph({
        children:[new TextRun({text:'CROMOS IT', bold:true, size:80, color:RED, font:'Calibri'})],
        alignment:AlignmentType.CENTER, spacing:{after:0},
      }),
      new Paragraph({
        children:[new TextRun({text:'BioLink Pro', bold:true, size:60, color:DARK, font:'Calibri'})],
        alignment:AlignmentType.CENTER, spacing:{after:200},
      }),
      new Paragraph({
        children:[new TextRun({text:'Guia Comercial & Planos de Venda', size:28, color:'666666', font:'Calibri'})],
        alignment:AlignmentType.CENTER, spacing:{after:120},
      }),
      new Paragraph({
        children:[new TextRun({text:'Versão 1.0  |  Março 2026', size:20, color:'999999'})],
        alignment:AlignmentType.CENTER, spacing:{after:800},
      }),
      new Paragraph({
        children:[new TextRun({text:'CONFIDENCIAL — USO INTERNO', bold:true, size:18, color:RED})],
        alignment:AlignmentType.CENTER,
      }),
      br(),
      new Paragraph({ children:[new PageBreak()] }),

      // ══════ SEÇÃO 1 — O QUE É ══════
      heading1('1. O que é o BioLink Pro?'),
      para('O BioLink Pro é uma página de "link na bio" profissional desenvolvida pela CROMOS IT para uso próprio e para venda a clientes. Funciona como alternativa ao Linktree, 100% em português, com controle total de dados, design personalizado e gestão via painel admin seguro.'),
      br(),
      heading3('Problema que resolve:'),
      bullet('O Instagram permite apenas 1 link na bio'),
      bullet('Ferramentas como Linktree são em inglês, caras e sem suporte no Brasil'),
      bullet('O cliente precisa de uma página profissional que mostre links, produtos e publicações do feed'),
      br(),
      heading3('Nossa solução:'),
      bullet('Página personalizada com as cores e identidade visual do cliente'),
      bullet('Grid de publicações em destaque — visitante clica e vai direto ao post do Instagram'),
      bullet('Links para WhatsApp, site, YouTube, cursos e mais'),
      bullet('Admin protegido por Google login — cliente edita sem precisar de programador'),
      bullet('Dados salvos na nuvem (Firebase) — nunca se perdem'),
      bullet('Hospedagem no Cloudflare — rápido no mundo inteiro, grátis até 100k acessos/dia'),
      br(),
      new Paragraph({ children:[new PageBreak()] }),

      // ══════ SEÇÃO 2 — PLANOS ══════
      heading1('2. Planos e Preços'),
      br(),
      plansTable(),
      br(),
      heading3('O que está incluso em todos os planos:'),
      bullet('✅ Página personalizada com nome, bio, badge e avatar do cliente'),
      bullet('✅ Grid de publicações em destaque (com upload de imagem)'),
      bullet('✅ Painel admin protegido por login Google ou e-mail/senha'),
      bullet('✅ Salvamento automático na nuvem (Firebase Firestore)'),
      bullet('✅ Funciona em qualquer dispositivo — mobile e desktop'),
      bullet('✅ SSL (HTTPS) incluído gratuitamente via Cloudflare'),
      bullet('✅ Links para WhatsApp, redes sociais, site, YouTube e outros'),
      br(),
      heading3('Diferenças entre planos:'),
      bullet('Starter: subdomínio nome.bio.cromosit.com — ideal para MEIs e pequenos negócios'),
      bullet('Pro: mesmo que Starter, com suporte via WhatsApp (resposta em 24h)'),
      bullet('Premium: configuramos o domínio próprio do cliente (ex: bio.empresa.com.br)'),
      bullet('Agência: múltiplos subdomínios — para agências que queiram revender'),
      br(),
      new Paragraph({ children:[new PageBreak()] }),

      // ══════ SEÇÃO 3 — PASSO A PASSO ══════
      heading1('3. Passo a Passo — Do contrato ao link no Instagram'),
      br(),
      stepsTable(),
      br(),
      heading3('Detalhamento de cada passo:'),
      br(),
      heading3('Passo 1 — Briefing do cliente (30 min)'),
      bullet('Nome completo ou nome do negócio'),
      bullet('Handle do Instagram (ex: @samuel.betim)'),
      bullet('Cores principais da marca (código HEX ou referência)'),
      bullet('Logo em PNG com fundo transparente'),
      bullet('Links que deseja incluir (WhatsApp, site, YouTube, etc.)'),
      bullet('Publicações do Instagram que quer destacar (links dos posts)'),
      bullet('Imagens de cada publicação (prints ou arquivos)'),
      br(),
      heading3('Passo 2 — Personalização do projeto (30 min)'),
      bullet('Abrir o arquivo index.html do BioLink Pro'),
      bullet('Atualizar: nome, cores, bio, badge, links iniciais'),
      bullet('Configurar e-mails autorizados como admin do cliente'),
      bullet('Salvar e testar localmente'),
      br(),
      heading3('Passo 3 — Deploy no Cloudflare (5 min)'),
      bullet('Acessar dash.cloudflare.com'),
      bullet('Workers e Pages → Criar aplicativo → Upload de ativo estático'),
      bullet('Arrastar o arquivo index.html'),
      bullet('Clicar em Deploy — URL gerada automaticamente'),
      br(),
      heading3('Passo 4 — Adicionar subdomínio (2 min)'),
      bullet('Ainda no Cloudflare, ir em Configurações → Domínios personalizados'),
      bullet('Clicar em Adicionar domínio'),
      bullet('Digitar: nome.bio.cromosit.com'),
      bullet('Salvar — DNS configurado automaticamente'),
      br(),
      heading3('Passo 5 — Firebase (5 min)'),
      bullet('Acessar console.firebase.google.com → projeto biolink-3eea7'),
      bullet('Authentication → Configurações → Domínios autorizados'),
      bullet('Adicionar: nome.bio.cromosit.com'),
      bullet('Salvar'),
      br(),
      heading3('Passo 6 — Configuração de conteúdo como admin (20 min)'),
      bullet('Acessar nome.bio.cromosit.com'),
      bullet('Clicar no botão vermelho (FAB) no canto inferior direito'),
      bullet('Fazer login com o e-mail autorizado'),
      bullet('Fazer upload da logo no avatar'),
      bullet('Adicionar/editar links do cliente'),
      bullet('Editar cada post: upload da imagem + colar link do Instagram'),
      bullet('Personalizar badge e bio'),
      br(),
      heading3('Passo 7 — Entrega ao cliente (5 min)'),
      bullet('Enviar a URL final: nome.bio.cromosit.com'),
      bullet('Enviar e-mail e senha admin para o cliente'),
      bullet('Instruir o cliente a colocar a URL na bio do Instagram'),
      bullet('Enviar o mini-guia de uso (próxima seção)'),
      br(),
      new Paragraph({ children:[new PageBreak()] }),

      // ══════ SEÇÃO 4 — GUIA DO CLIENTE ══════
      heading1('4. Mini-Guia de Uso para o Cliente'),
      para('Enviar este guia por WhatsApp ou e-mail após a entrega:'),
      br(),
      new Paragraph({
        children:[new TextRun({text:'🔗  Como usar o seu BioLink Pro', bold:true, size:24, color:RED})],
        shading:{type:ShadingType.SOLID,color:'fff5f5',fill:'fff5f5'},
        spacing:{before:200,after:200},
        indent:{left:240},
      }),
      br(),
      heading3('Acessar o modo de edição (Admin):'),
      bullet('1. Abra seu endereço: nome.bio.cromosit.com'),
      bullet('2. Clique no botão vermelho pulsante no canto inferior direito da tela'),
      bullet('3. Clique em "Entrar com Google" e use seu e-mail autorizado'),
      bullet('4. O ícone ficará branco com escudo vermelho = modo admin ativo'),
      br(),
      heading3('Adicionar ou editar um link:'),
      bullet('No modo admin, aparece o botão "+ Novo link" na seção Links'),
      bullet('Passe o mouse sobre um link existente → aparecem os botões Editar (lápis) e Excluir (lixeira)'),
      bullet('Clique em Editar → altere título, descrição, URL e ícone → Salvar'),
      br(),
      heading3('Adicionar ou editar uma publicação:'),
      bullet('No modo admin, passe o mouse sobre qualquer post → aparecem botões Editar e Excluir'),
      bullet('Clique em Editar → faça upload da imagem do post → cole o link do Instagram → Salvar'),
      bullet('O ponto vermelho no canto do post indica que o link está configurado'),
      heading3('Alterar foto de perfil:'),
      bullet('No modo admin, aparece um botão de upload abaixo do avatar'),
      bullet('Clique nele e selecione a nova foto'),
      br(),
      heading3('Reordenar os links:'),
      bullet('No modo admin, cada link aparece com um ícone de 6 pontos (⠿) no lado esquerdo'),
      bullet('Clique e segure nesse ícone → arraste para a posição desejada → solte'),
      br(),
      heading3('Colocar a URL na bio do Instagram:'),
      bullet('Abra o Instagram → perfil → Editar perfil → Site'),
      bullet('Cole: nome.bio.cromosit.com (ou seu domínio personalizado)'),
      bullet('Salvar'),
      br(),
      new Paragraph({ children:[new PageBreak()] }),

      // ══════ SEÇÃO 5 — ANÁLISE COMPETITIVA ══════
      heading1('5. Por que o BioLink Pro vs. Linktree e Beacons?'),
      br(),
      compareTable(),
      br(),
      para('Nossa principal vantagem: somos a única solução 100% em português com suporte via WhatsApp, preço em Real e dados no Brasil. Para pequenas e médias empresas brasileiras, isso faz toda a diferença.', {bold:false}),
      br(),
      new Paragraph({ children:[new PageBreak()] }),

      // ══════ SEÇÃO 6 — PROJEÇÃO FINANCEIRA ══════
      heading1('6. Projeção Financeira Simplificada'),
      br(),
      heading3('Cenário Conservador — 6 meses'),
      new Table({
        width:{size:100,type:WidthType.PERCENTAGE},
        rows:[
          new TableRow({children:[
            new TableCell({children:[new Paragraph({children:[new TextRun({text:'Mês',bold:true,size:18,color:WHITE})],alignment:AlignmentType.CENTER})],shading:{type:ShadingType.SOLID,color:RED,fill:RED},margins:{top:80,bottom:80,left:80,right:80}}),
            new TableCell({children:[new Paragraph({children:[new TextRun({text:'Clientes Starter (R$49)',bold:true,size:18,color:WHITE})],alignment:AlignmentType.CENTER})],shading:{type:ShadingType.SOLID,color:RED,fill:RED},margins:{top:80,bottom:80,left:80,right:80}}),
            new TableCell({children:[new Paragraph({children:[new TextRun({text:'Clientes Pro (R$99)',bold:true,size:18,color:WHITE})],alignment:AlignmentType.CENTER})],shading:{type:ShadingType.SOLID,color:RED,fill:RED},margins:{top:80,bottom:80,left:80,right:80}}),
            new TableCell({children:[new Paragraph({children:[new TextRun({text:'MRR Total',bold:true,size:18,color:WHITE})],alignment:AlignmentType.CENTER})],shading:{type:ShadingType.SOLID,color:RED,fill:RED},margins:{top:80,bottom:80,left:80,right:80}}),
          ],tableHeader:true}),
          ...[[1,'2','0','R$ 98'],[2,'4','1','R$ 295'],[3,'6','2','R$ 492'],[4,'8','3','R$ 689'],[5,'10','4','R$ 886'],[6,'12','5','R$ 1.083']].map(([m,s,p,t],i)=>new TableRow({children:[
            new TableCell({children:[new Paragraph({children:[new TextRun({text:m.toString(),size:18,color:'333333'})],alignment:AlignmentType.CENTER})],shading:i%2?{type:ShadingType.SOLID,color:LGRAY,fill:LGRAY}:undefined,margins:{top:60,bottom:60,left:80,right:80}}),
            new TableCell({children:[new Paragraph({children:[new TextRun({text:s,size:18,color:'333333'})],alignment:AlignmentType.CENTER})],shading:i%2?{type:ShadingType.SOLID,color:LGRAY,fill:LGRAY}:undefined,margins:{top:60,bottom:60,left:80,right:80}}),
            new TableCell({children:[new Paragraph({children:[new TextRun({text:p,size:18,color:'333333'})],alignment:AlignmentType.CENTER})],shading:i%2?{type:ShadingType.SOLID,color:LGRAY,fill:LGRAY}:undefined,margins:{top:60,bottom:60,left:80,right:80}}),
            new TableCell({children:[new Paragraph({children:[new TextRun({text:t,size:18,color:i===5?RED:'333333',bold:i===5})],alignment:AlignmentType.CENTER})],shading:i%2?{type:ShadingType.SOLID,color:LGRAY,fill:LGRAY}:undefined,margins:{top:60,bottom:60,left:80,right:80}}),
          ]})),
        ],
      }),
      br(),
      para('💡 Custo de hospedagem: R$ 0 (Cloudflare gratuito até 100.000 requisições/dia). O lucro é quase 100% da receita.', {color:RED, bold:true}),
      br(),
      new Paragraph({ children:[new PageBreak()] }),

      // ══════ SEÇÃO 7 — FAQ ══════
      heading1('7. Perguntas Frequentes dos Clientes'),
      br(),
      heading3('O link da bio vai sumir se eu parar de pagar?'),
      para('Sim. O serviço é por assinatura mensal. Se cancelar, desativamos o subdomínio. Recomendamos oferecer um período de carência de 15 dias antes de desativar.'),
      br(),
      heading3('Posso usar meu próprio domínio?'),
      para('Sim, no plano Premium. Para isso, seu domínio precisa estar gerenciado pelo Cloudflare ou você nos fornecerá acesso ao painel de DNS para configurarmos o registro CNAME.'),
      br(),
      heading3('O cliente pode editar sozinho depois da entrega?'),
      para('Sim. O modo admin permite que o cliente adicione e edite links e posts, faça upload de imagens, altere bio, badge e tema de cores — tudo sem precisar de programador.'),
      br(),
      heading3('As fotos dos posts ficam salvas?'),
      para('Sim. As imagens são salvas na nuvem (Firebase). Recomendamos que as imagens tenham no máximo 800×800px para garantir velocidade de carregamento.'),
      br(),
      heading3('Funciona no celular?'),
      para('Sim. A página é totalmente responsiva e otimizada para mobile — que é o principal acesso via Instagram.'),
      br(),
      heading3('É seguro? Qualquer um pode entrar como admin?'),
      para('Não. O modo admin requer autenticação via Google ou e-mail/senha específicos. Apenas os e-mails autorizados por você durante o setup têm acesso.'),
      br(),

      // ══════ RODAPÉ FINAL ══════
      new Paragraph({
        children:[new TextRun({text:'CROMOS IT  |  Consultoria & Treinamentos SAP  |  +15 anos de mercado', size:18, color:'888888'})],
        alignment:AlignmentType.CENTER,
        border:{top:{color:RED,size:4,space:8,style:BorderStyle.SINGLE}},
        spacing:{before:480},
      }),
      new Paragraph({
        children:[new TextRun({text:'bio.cromosit.com  |  cromosit.com.br  |  +55 41 9506-5028', size:18, color:RED})],
        alignment:AlignmentType.CENTER,
        spacing:{before:80},
      }),
    ],
  }],
});

const outPath = path.join('C:\\Users\\samue\\01 - Bio Link Pro\\Documentos', '04-Guia-Comercial-BioLink-Pro.docx');
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(outPath, buf);
  console.log('✅ Documento gerado:', outPath);
  console.log('📄 Tamanho:', (buf.length / 1024).toFixed(1), 'KB');
}).catch(e => {
  console.error('❌ Erro:', e.message);
});
