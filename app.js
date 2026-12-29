// Languages: English is written in the pages; French comes from this list.
const FR = {
 "Services": "Services",
 "Dashboard": "Tableau de bord",
 "Log out": "Déconnexion",
 "Log in": "Connexion",
 "Join free": "Inscription gratuite",
 "WhatsApp us": "Écrivez-nous",
 "The database is not connected yet. Accounts and listings will work once config.js is filled in.": "La base de données n'est pas encore connectée. Les comptes et les annonces fonctionneront une fois config.js rempli.",
 "Find trusted services. Grow your business.": "Trouvez des services fiables. Développez votre activité.",
 "ElevateEdge connects clients with entrepreneurs in every field. Compare services and talk to the provider directly on WhatsApp.": "ElevateEdge met en relation les clients avec des entrepreneurs de tous les domaines. Comparez les services et discutez directement avec le prestataire sur WhatsApp.",
 "Find a service": "Trouver un service",
 "Offer your service": "Proposer un service",
 "Categories": "Catégories",
 "What do you need?": "De quoi avez-vous besoin ?",
 "Latest": "Nouveautés",
 "New services": "Services récents",
 "Loading…": "Chargement…",
 "How it works": "Comment ça marche",
 "Three simple steps": "Trois étapes simples",
 "1. Create an account": "1. Créez un compte",
 "Join free as a client or an entrepreneur.": "Inscrivez-vous gratuitement comme client ou entrepreneur.",
 "2. Post or search": "2. Publiez ou recherchez",
 "List what you offer, or find the service you need.": "Publiez votre offre ou trouvez le service qu'il vous faut.",
 "3. Connect": "3. Contactez",
 "Send a request or chat on WhatsApp.": "Envoyez une demande ou discutez sur WhatsApp.",
 "About us": "À propos",
 "Built for every entrepreneur": "Conçu pour tous les entrepreneurs",
 "People with real skills often have no single place to be found. ElevateEdge gives them one, starting with the community at HISMIL University Institute.": "Les personnes qui ont de vraies compétences n'ont souvent aucun endroit où se faire connaître. ElevateEdge leur en offre un, en commençant par la communauté de l'Institut universitaire HISMIL.",
 "Founder, Graphic Design & Engineering": "Fondatrice, design graphique et ingénierie",
 "No services yet. Be the first to post one.": "Aucun service pour le moment. Soyez le premier à en publier un.",
 "Could not load services. Please try again.": "Impossible de charger les services. Veuillez réessayer.",
 "Browse services": "Parcourir les services",
 "Search services or entrepreneurs…": "Rechercher un service ou un entrepreneur…",
 "All categories": "Toutes les catégories",
 "No services found.": "Aucun service trouvé.",
 "by": "par",
 "Chat on WhatsApp": "Discuter sur WhatsApp",
 "Send request": "Envoyer une demande",
 "Only client accounts can send requests.": "Seuls les comptes clients peuvent envoyer des demandes.",
 "Request saved. The entrepreneur will see it in their dashboard. For a faster reply, use WhatsApp.": "Demande enregistrée. L'entrepreneur la verra dans son tableau de bord. Pour une réponse plus rapide, utilisez WhatsApp.",
 "You already requested this service.": "Vous avez déjà demandé ce service.",
 "Could not send the request. Please try again.": "Impossible d'envoyer la demande. Veuillez réessayer.",
 "Create account": "Créer un compte",
 "Email": "E-mail",
 "Password": "Mot de passe",
 "I am": "Je suis",
 "A client looking to hire": "Un client à la recherche d'un prestataire",
 "An entrepreneur offering services": "Un entrepreneur qui propose des services",
 "Full name": "Nom complet",
 "WhatsApp number": "Numéro WhatsApp",
 "Password (8 characters or more)": "Mot de passe (8 caractères minimum)",
 "I agree that my name and WhatsApp number are shared: publicly on my listings if I am an entrepreneur, or with the entrepreneurs I send requests to.": "J'accepte que mon nom et mon numéro WhatsApp soient partagés : publiquement sur mes annonces si je suis entrepreneur, ou avec les entrepreneurs à qui j'envoie des demandes.",
 "Forgot your password? Message us": "Mot de passe oublié ? Écrivez-nous",
 "The database is not connected yet.": "La base de données n'est pas encore connectée.",
 "Enter a valid WhatsApp number.": "Entrez un numéro WhatsApp valide.",
 "Account created. Check your email to confirm it, then log in.": "Compte créé. Confirmez-le par e-mail, puis connectez-vous.",
 "Wrong email or password.": "E-mail ou mot de passe incorrect.",
 "This email is already registered. Log in instead.": "Cet e-mail est déjà inscrit. Connectez-vous.",
 "Something went wrong. Please try again.": "Une erreur s'est produite. Veuillez réessayer.",
 "Please log in": "Veuillez vous connecter",
 "Welcome": "Bienvenue",
 "Post a service": "Publier un service",
 "Category": "Catégorie",
 "Title": "Titre",
 "Description": "Description",
 "Starting price": "Prix de départ",
 "From 5,000 frs": "À partir de 5 000 frs",
 "Publish": "Publier",
 "My services": "Mes services",
 "Requests from clients": "Demandes des clients",
 "My requests": "Mes demandes",
 "Could not load requests.": "Impossible de charger les demandes.",
 "No requests yet.": "Aucune demande pour le moment.",
 "From": "De",
 "Sent to": "Envoyée à",
 "Reply on WhatsApp": "Répondre sur WhatsApp",
 "Nothing posted yet.": "Rien de publié pour le moment.",
 "Remove": "Supprimer",
 "Remove this service?": "Supprimer ce service ?",
 "Could not remove it. Please try again.": "Suppression impossible. Veuillez réessayer.",
 "Could not publish. Please try again.": "Publication impossible. Veuillez réessayer.",
 "Published.": "Publié.",
 "Home": "Accueil",
 "Account": "Compte",
 "Design & Branding": "Design et image de marque",
 "Web & App Development": "Développement web et mobile",
 "Digital Marketing": "Marketing digital",
 "Business Strategy & Consulting": "Stratégie et conseil",
 "Cybersecurity": "Cybersécurité",
 "AI & Automation": "IA et automatisation",
 "Trade, Parts & Logistics": "Commerce, pièces et logistique",
 "Other": "Autre",
 "Hello ElevateEdge, I need help.": "Bonjour ElevateEdge, j'ai besoin d'aide.",
 "Hello, I forgot my ElevateEdge password.": "Bonjour, j'ai oublié mon mot de passe ElevateEdge."
};
function savedLang(){ try{ return localStorage.getItem('ee_lang'); }catch(e){ return null; } }
let LANG = savedLang() || ((navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en');
const t = s => (LANG === 'fr' && Object.prototype.hasOwnProperty.call(FR, s)) ? FR[s] : s;
const authError = m => /invalid login/i.test(m) ? t('Wrong email or password.') : /already registered/i.test(m) ? t('This email is already registered. Log in instead.') : (LANG === 'fr' ? t('Something went wrong. Please try again.') : m);

// Translates the fixed text of a page. Runs before any user content is added.
function translatePage(){
  document.documentElement.lang = LANG;
  if(LANG !== 'fr') return;
  document.title = document.title.split(' — ').map(t).join(' — ');
  const walk = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
  let n; while((n = walk.nextNode())){ const s = n.nodeValue.trim(); if(s && FR[s]) n.nodeValue = n.nodeValue.replace(s, () => FR[s]); }
  document.querySelectorAll('[placeholder]').forEach(el => el.placeholder = t(el.placeholder));
}

// Shared code for every page.
const ADMIN_WHATSAPP = '237692836583';
const CATEGORIES = ['Design & Branding','Web & App Development','Digital Marketing','Business Strategy & Consulting','Cybersecurity','AI & Automation','Trade, Parts & Logistics','Other'];
const db = (SUPABASE_URL && SUPABASE_KEY && window.supabase) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Cameroon numbers typed without the country code get 237 added.
function cleanPhone(v){ let d = String(v).replace(/\D/g,'').replace(/^00/,''); if(d.length===9 && d[0]==='6') d='237'+d; return d; }
const waLink = (num, text) => `https://wa.me/${cleanPhone(num)}?text=${encodeURIComponent(text)}`;
function say(el, text, ok){ el.className = 'form-msg ' + (ok ? 'success' : 'error'); el.textContent = text; }

async function currentUser(){
  if(!db) return null;
  const { data:{ session } } = await db.auth.getSession();
  if(!session) return null;
  const { data } = await db.from('profiles').select('*').eq('id', session.user.id).single();
  return data ? { ...data, email: session.user.email } : null;
}

async function layout(){
  translatePage();
  const me = await currentUser();
  const links = `<a class="nav" href="services.html">${t('Services')}</a>` + (me
    ? `<a class="btn btn-small btn-brass" href="dashboard.html">${t('Dashboard')}</a><button class="btn btn-small btn-outline-dark" id="logout">${t('Log out')}</button>`
    : `<a class="nav" href="account.html">${t('Log in')}</a><a class="btn btn-small btn-brass" href="account.html#join">${t('Join free')}</a>`);
  $('header').innerHTML = `<div class="wrap row bar"><a class="logo" href="index.html">Elevate<span>Edge</span></a><div class="row">${links}<button class="btn btn-small btn-outline-dark" id="lang" aria-label="${LANG==='fr'?'Switch to English':'Passer en français'}">${LANG==='fr'?'EN':'FR'}</button></div></div>`;
  $('footer').innerHTML = `<p>© ${new Date().getFullYear()} ElevateEdge Solutions</p>
    <a class="btn wa fab" target="_blank" rel="noopener" href="${waLink(ADMIN_WHATSAPP,t('Hello ElevateEdge, I need help.'))}">${t('WhatsApp us')}</a>`;
  $('lang').onclick = () => { try{ localStorage.setItem('ee_lang', LANG==='fr'?'en':'fr'); }catch(e){} location.reload(); };
  if(me) $('logout').onclick = async () => { await db.auth.signOut(); location.href = 'index.html'; };
  if(!db) document.querySelector('main').insertAdjacentHTML('afterbegin','<div class="notice">' + t('The database is not connected yet. Accounts and listings will work once config.js is filled in.') + '</div>');
  return me;
}

async function getServices(){
  if(!db) return [];
  const { data, error } = await db.from('services').select('*').order('created_at',{ascending:false});
  if(error) throw error;
  return data;
}

function serviceCard(s){
  return `<div class="card"><div class="kicker">${esc(t(s.category))}</div><h3>${esc(s.title)}</h3>
    <p>${t('by')} ${esc(s.provider_name)}</p><p>${esc(s.description)}</p><div class="price">${esc(s.price)}</div>
    <div class="row"><a class="btn btn-small wa" target="_blank" rel="noopener" href="${esc(waLink(s.provider_whatsapp, LANG==='fr' ? `Bonjour ${s.provider_name}, j'ai vu « ${s.title} » sur ElevateEdge.` : `Hello ${s.provider_name}, I saw "${s.title}" on ElevateEdge.`))}">${t('Chat on WhatsApp')}</a>
    <button class="btn btn-small btn-brass" data-request="${esc(s.id)}">${t('Send request')}</button></div>
    <p class="form-msg" id="msg-${esc(s.id)}"></p></div>`;
}

function bindRequests(root, me){
  root.querySelectorAll('[data-request]').forEach(b => b.onclick = async () => {
    const msg = $('msg-' + b.dataset.request);
    if(!me){ location.href = 'account.html'; return; }
    if(me.role !== 'client') return say(msg, t('Only client accounts can send requests.'));
    b.disabled = true;
    const { error } = await db.from('requests').insert({ service_id: b.dataset.request });
    if(!error) return say(msg, t('Request saved. The entrepreneur will see it in their dashboard. For a faster reply, use WhatsApp.'), true);
    b.disabled = false;
    say(msg, error.code === '23505' ? t('You already requested this service.') : t('Could not send the request. Please try again.'));
  });
}