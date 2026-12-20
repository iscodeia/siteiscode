(function () {
  var translations = {
    'serviços': 'services', 'portfólio': 'portfolio', 'método': 'process',
    'sobre': 'about', 'insights': 'insights', 'contato': 'contact',
    'agendar conversa': 'book a call', 'falar com especialista': 'talk to a specialist',
    'ver como funciona': 'see how it works', 'falar agora': 'talk now',
    'explorar serviços': 'explore services', 'nossos serviços': 'our services',
    'como trabalhamos': 'how we work', 'perguntas': 'questions',
    'vamos': 'let’s', 'conversar': 'talk', 'chamar no whatsapp': 'chat on whatsapp',
    'enviar e-mail': 'send email', 'pedir orçamento': 'request a quote',
    'pedir auditoria': 'request an audit', 'todos os artigos': 'all articles',
    'conteúdo em breve': 'content coming soon', 'ler artigo': 'read article',
    'navegação': 'navigation', 'home': 'home', 'whatsapp': 'whatsapp',
    'instagram': 'instagram', 'facebook': 'facebook',
    'clientes ativos': 'active clients', 'projetos concluídos': 'completed projects',
    'no mercado digital': 'in the digital market', 'operação contínua': 'continuous operation',
    'e-commerce completo': 'complete e-commerce', 'landing pages': 'landing pages',
    'design exclusivo': 'custom design', 'seo técnico': 'technical seo',
    'layout personalizado': 'custom layout', 'do briefing ao go-live': 'from brief to go-live',
    'entrega completa': 'complete delivery', 'resultado': 'results',
    'a vitrine do seu negócio não pode ser genérica.': 'your business storefront cannot be generic.',
    'sua loja pronta para vender — sem etapas faltando.': 'your store ready to sell — with no steps missing.',
    'sua plataforma já existe. só não representa quem você é.': 'your platform already exists. it just does not represent who you are.',
    'seu digital evoluindo todo mês — sem virar dor de cabeça.': 'your digital presence evolving every month — without headaches.',
    'fundador / is.code': 'founder / is.code', 'quem desenha é quem entrega.': 'the person who designs is the person who delivers.',
    'disponível': 'available', 'aceitando 2 novos projetos': 'accepting 2 new projects',
    'retrato / 2026': 'portrait / 2026', 'perguntas frequentes': 'frequently asked questions',
    'portfólio selecionado': 'selected portfolio', 'projetos que': 'projects that',
    'geram resultado': 'drive results', 'quero um projeto assim': 'I want a project like this',
    'ver site': 'visit site', 'cliente': 'client', 'sobre / fundador': 'about / founder',
    'tecnologia de quem está do seu lado.': 'technology from people who are on your side.',
    'resposta em até 1 dia útil': 'reply within 1 business day',
    'endereço': 'address', 'email': 'email', 'enviar briefing': 'send a brief',
    'conversar comigo': 'talk with me', 'sites & landing': 'websites & landing',
    'agentes de ia': 'ai agents', 'ia para vendas': 'ai for sales', 'automações': 'automations',
    'do zero ao digital.': 'from zero to digital.', 'do digital ao': 'from digital to',
    'presença': 'presence', 'loja': 'store', 'marca': 'brand', 'resultado': 'results',
    'o que estamos aprendendo': 'what we are learning',
    'sobre ia, vendas e produto.': 'about ai, sales and products.',
    'um método em quatro tempos — direto': 'a four-stage method — straightforward',
    'ao ponto, do diagnóstico à operação.': 'from diagnosis to operation.',
    'o que costumam': 'what clients commonly',
    'perguntar antes': 'ask before',
    'de fechar.': 'working with us.',
    'encontrado no google.': 'found on google.',
    'recomendado nas buscas com ia.': 'recommended in ai search.',
    'desenvolvimento': 'development',
    'mediano custa': 'done poorly costs',
    'caro —': 'dearly —',
    'a is.code entrega': 'is.code delivers',
    'sites, landing pages e e-commerces completos —': 'complete websites, landing pages and e-commerce stores —',
    'layout exclusivo, configuração total e tecnologia certa para cada projeto, do briefing ao go-live.': 'custom layout, complete setup and the right technology for each project, from brief to go-live.',
    'da landing page ao e-commerce com centenas de produtos — a is.code entrega do zero ao go-live, sem etapas faltando e sem terceirizar o que é crítico.': 'from landing pages to e-commerce stores with hundreds of products — is.code delivers from zero to go-live, with no missing steps and no outsourcing of what matters.',
    'conta o que está te travando hoje — gargalo de atendimento, site que não vende, carrinho abandonado. devolvemos um diagnóstico com 3 oportunidades concretas em 1 dia útil.': 'tell us what is holding you back today — customer support bottlenecks, a website that does not sell or abandoned carts. we return a diagnosis with 3 practical opportunities within 1 business day.',
    'a tecnologia que grandes empresas usam — agora ao alcance do seu negócio.': 'the technology used by large companies — now within reach of your business.',
    '© 2026 is.code · itaporanga · sp · brasil': '© 2026 is.code · itaporanga · sp · brazil',
    'is.code / agência ia · e-commerce · sites': 'is.code / ai agency · e-commerce · websites',
    'operando': 'operating',
    'a is.code desenvolve sites institucionais, landing pages e e-commerces completos — com layout exclusivo, configuração do início ao fim e tecnologia escolhida de acordo com o que cada negócio realmente precisa.': 'is.code builds corporate websites, landing pages and complete e-commerce stores — with custom layouts, end-to-end setup and technology chosen for what each business actually needs.',
    'entrega completa — do briefing ao go-live': 'complete delivery — from brief to go-live',
    'cases': 'cases', 'erro 404': 'error 404'
  };

  // Frases mais longas primeiro, regex compiladas uma única vez.
  var phraseRules = Object.keys(translations)
    .filter(function (key) { return key.length > 3; })
    .sort(function (a, b) { return b.length - a.length; })
    .map(function (key) {
      var escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return {
        re: new RegExp('(^|[^\\p{L}])(' + escaped + ')(?![\\p{L}])', 'giu'),
        replacement: translations[key]
      };
    });

  function readSavedLang() {
    try { return localStorage.getItem('iscodeLang'); } catch (e) { return null; }
  }
  var lang = readSavedLang() === 'en' ? 'en' : 'pt';
  var observer = null;
  var translating = false;
  var pendingRoots = [];
  var scheduled = false;

  function setText(node, value) {
    node.__iscodeLastSet = value;
    if (node.nodeValue !== value) node.nodeValue = value;
  }

  // Se o React trocou o texto (ex.: palavra digitando no hero), o texto
  // atual vira o novo original em vez de restaurar um valor velho.
  function refreshOriginal(node) {
    if (!node.__iscodeOriginal) {
      node.__iscodeOriginal = node.nodeValue;
    } else if (node.nodeValue !== node.__iscodeLastSet &&
               node.nodeValue !== node.__iscodeOriginal) {
      node.__iscodeOriginal = node.nodeValue;
    }
  }

  function translateNode(node) {
    if (!node.parentElement || node.parentElement.closest('script,style,svg')) return;
    refreshOriginal(node);
    var original = node.__iscodeOriginal;
    var normalized = original.replace(/\s+/g, ' ').trim();
    if (!normalized) return;
    var exact = translations[normalized.toLowerCase()];
    if (exact) {
      var m = original.match(/^(\s*)[\s\S]*?(\s*)$/);
      setText(node, (m ? m[1] : '') + exact + (m ? m[2] : ''));
      return;
    }
    var value = original;
    for (var i = 0; i < phraseRules.length; i++) {
      var rule = phraseRules[i];
      rule.re.lastIndex = 0;
      value = value.replace(rule.re, function (match, prefix) {
        return prefix + rule.replacement;
      });
    }
    setText(node, value);
  }

  function restoreNode(node) {
    refreshOriginal(node);
    if (node.__iscodeOriginal) setText(node, node.__iscodeOriginal);
  }

  function walk(root, fn) {
    if (!root) return;
    if (root.nodeType === 3) { fn(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(fn);
  }

  // Traduz sem disparar o próprio MutationObserver (era o loop que travava a página).
  function withObserverPaused(fn) {
    if (translating) { fn(); return; }
    translating = true;
    if (observer) observer.disconnect();
    try { fn(); } finally {
      translating = false;
      if (observer && document.body) {
        observer.observe(document.getElementById('root') || document.body, {
          childList: true, subtree: true, characterData: true
        });
      }
    }
  }

  function translateDocument() {
    withObserverPaused(function () {
      var title = document.querySelector('title');
      if (title) {
        title.textContent = lang === 'en'
          ? 'is.code · ai, websites, e-commerce, SEO, GEO and AEO'
          : 'is.code · ia, sites, e-commerce, SEO, GEO e AEO';
      }
      setMetaTranslations(lang);
      if (lang === 'en') walk(document.body, translateNode);
      else walk(document.body, restoreNode);
    });
  }

  function scheduleTranslate(root) {
    if (root) pendingRoots.push(root);
    if (scheduled) return;
    scheduled = true;
    // Agrupa as mudanças do React (ex.: palavra digitando no hero) numa passada só.
    setTimeout(function () {
      scheduled = false;
      var roots = pendingRoots;
      pendingRoots = [];
      if (lang !== 'en') return;
      withObserverPaused(function () {
        roots.forEach(function (r) { walk(r, translateNode); });
      });
    }, 80);
  }

  function applyLanguage(next) {
    lang = next === 'en' ? 'en' : 'pt';
    try { localStorage.setItem('iscodeLang', lang); } catch (e) {}
    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');
    document.documentElement.setAttribute('data-language', lang);
    if (window.iscodeI18n) window.iscodeI18n.lang = lang;
    translateDocument();
  }

  function setMetaTranslations(nextLang) {
    var en = nextLang === 'en';
    var pairs = [
      ['meta[property="og:title"]', 'is.code · ai, websites, e-commerce, SEO, GEO and AEO', 'is.code · ia, sites, e-commerce, SEO, GEO e AEO'],
      ['meta[name="twitter:title"]', 'is.code · ai, websites, e-commerce, SEO, GEO and AEO', 'is.code · ia, sites, e-commerce, SEO, GEO e AEO'],
      ['meta[property="og:description"]', 'Websites, online stores, AI agents and search optimization.', 'Sites, lojas virtuais, agentes de IA e otimização para Google e buscas com IA.'],
      ['meta[name="twitter:description"]', 'Websites, online stores, AI agents and search optimization.', 'Sites, lojas virtuais, agentes de IA e otimização para Google e buscas com IA.'],
      ['meta[property="og:image:alt"]', 'is.code - websites, e-commerce and artificial intelligence', 'is.code - sites, e-commerce e inteligência artificial']
    ];
    pairs.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (el) el.content = en ? pair[1] : pair[2];
    });
  }

  window.iscodeI18n = {
    lang: lang,
    setLanguage: applyLanguage,
    translateDocument: translateDocument,
    t: function (text) { return lang === 'en' ? (translations[text.toLowerCase()] || text) : text; }
  };

  document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');
  document.documentElement.setAttribute('data-language', lang);

  function init() {
    observer = new MutationObserver(function (mutations) {
      if (translating || lang !== 'en') return;
      mutations.forEach(function (m) {
        if (m.type === 'characterData') scheduleTranslate(m.target);
        m.addedNodes.forEach(function (n) { scheduleTranslate(n); });
      });
    });
    translateDocument();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
