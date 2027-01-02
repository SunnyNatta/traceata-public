import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'Nous ne collectons rien' },
  {
    kind: 'p',
    html: 'L’app Traceata n’a ni comptes, ni serveurs, ni outils de mesure d’audience, ni publicité. Nous ne recevons, ne stockons ni ne traitons aucune de vos données d’app. Il n’y a rien à pirater, à vendre ou à réclamer par voie judiciaire. Tout simplement, nous ne les avons pas.',
  },
  { kind: 'h2', text: 'Ce qui reste sur votre iPhone' },
  {
    kind: 'p',
    html: 'Vos tracés enregistrés, les notes et titres de vos sorties, vos lieux enregistrés, les sorties importées d’Apple Health et les réglages de l’app sont stockés uniquement sur votre appareil, dans le stockage privé de l’app.',
  },
  {
    kind: 'p',
    html: 'Traceata ne copie, n’importe et ne stocke ni vos photos ni vos vidéos. Avec votre autorisation, elle utilise le framework Photos d’Apple pour afficher les photos et vidéos prises pendant la période d’une sortie, et pour rechercher des sorties passées dans votre photothèque. Les légendes que vous saisissez dans Traceata sont écrites dans ces photos. Elles restent dans votre photothèque : Traceata les lit sur votre appareil et ne les envoie jamais. Elle peut télécharger un élément depuis votre propre Photos iCloud pour l’afficher.',
  },
  {
    kind: 'p',
    html: 'Si vous sauvegardez votre iPhone, sur iCloud ou sur votre ordinateur, les données de l’app sont incluses dans cette sauvegarde comme celles de n’importe quelle autre app. Cette sauvegarde vous appartient, elle est chiffrée, entre vous et Apple. Nous ne la voyons jamais.',
  },
  { kind: 'h2', text: 'Localisation, mouvements et notifications' },
  {
    kind: 'p',
    html: '<b>Localisation.</b> Traceata utilise votre position pour enregistrer vos sorties et pour montrer où vous êtes sur la carte. Pendant l’enregistrement d’une sortie, l’enregistrement continue en arrière-plan. Si vous réglez la localisation sur « Toujours », l’enregistrement se poursuit de façon plus fiable quand l’app est fermée, et une Aventure de plusieurs jours en a besoin, car elle enregistre pendant des jours. Vos sorties sont stockées uniquement sur votre iPhone et ne nous sont jamais envoyées. Certaines fonctions envoient des positions à Apple ou à OpenStreetMap : voir <a href="#what-leaves">Ce qui quitte votre iPhone</a>.',
  },
  {
    kind: 'p',
    html: '<b>Mouvements et forme.</b> Traceata utilise les données de mouvement pour détecter quand vous êtes immobile, afin qu’une Aventure de plusieurs jours puisse cesser d’utiliser la localisation et économiser la batterie, et lit le baromètre pour enregistrer l’altitude. Les données de mouvement restent sur votre iPhone et ne sont jamais envoyées nulle part.',
  },
  {
    kind: 'p',
    html: '<b>Notifications.</b> Les rappels, comme le point du soir pendant une Aventure de plusieurs jours, sont programmés par l’app sur votre iPhone. Il n’y a pas de serveur de notifications push, et rien concernant votre sortie ne quitte votre appareil pour les envoyer.',
  },
  { kind: 'h2', text: 'Ce qui quitte votre iPhone', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata n’a pas de serveurs : rien de tout cela ne nous parvient. Ces requêtes partent directement de votre iPhone vers le service nommé, qui voit aussi votre adresse IP, comme tout serveur.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Noms de lieux.</b> Pour nommer vos sorties et les lieux qu’elles traversent, y compris les sorties que vous importez depuis des fichiers ou Apple Health, Traceata envoie une coordonnée à <a href="https://www.apple.com/legal/privacy/">Apple</a>. Cela concerne les titres des sorties, l’histoire et le journal de la sortie, les PDF, les voyages, les cartes postales et les plans.',
      '<b>Sorties à partir de vos photos.</b> Depuis la version 1.5.0, Traceata peut retrouver des sorties passées d’après le moment et le lieu où vos photos ont été prises. La recherche s’effectue sur votre iPhone. Pour nommer une sortie retrouvée et ses lieux, elle envoie leurs coordonnées à <a href="https://www.apple.com/legal/privacy/">Apple</a>. Vos photos ne sont pas envoyées.',
      '<b>Planification, recherche et recalcul d’itinéraire.</b> La création d’un itinéraire envoie ses points à <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. La recherche d’un lieu envoie les mots recherchés et la zone de la carte. Si vous quittez un itinéraire que vous suivez et qu’un nouveau chemin de retour est calculé, votre position et un point de l’itinéraire sont également envoyés.',
      '<b>Panneaux stop.</b> Quand vous suivez un itinéraire routier ou cyclable, Traceata demande à <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a>, via overpass-api.de, les panneaux stop des carrés de carte (environ 2 km) que l’itinéraire traverse. Elle n’envoie ni votre position, ni votre itinéraire, ni vos sorties, mais les carrés montrent à peu près où passe l’itinéraire. Le service voit aussi la version de l’app. Les carrés sont conservés sur votre iPhone pendant 30 jours. Données des panneaux stop © contributeurs d’OpenStreetMap.',
      '<b>Cartes.</b> Afficher une carte, ou en dessiner une dans une vidéo, une image ou un PDF, charge des images de carte depuis <a href="https://www.apple.com/legal/privacy/">Apple Maps</a> : Apple voit donc la zone.',
    ],
  },
  { kind: 'h2', text: 'Photos' },
  {
    kind: 'p',
    html: 'Avec votre autorisation, Traceata lit les photos de votre photothèque sur votre iPhone : pour les associer à la période d’une sortie, et pour rechercher dans la photothèque des sorties passées d’après le moment et le lieu où elles ont été prises. Quand vous saisissez une légende, Traceata l’écrit dans cette photo. Pour afficher un élément conservé dans Photos iCloud, elle peut le télécharger depuis votre propre iCloud. Les photos ne sont pas copiées dans l’app et ne sont jamais envoyées par Traceata.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Si vous choisissez d’importer depuis Apple Health, Traceata demande un accès en lecture seule à vos séances d’entraînement et à leurs itinéraires GPS. Elle lit le type, la date, la durée, la distance et l’itinéraire de chaque séance, pour que vous puissiez lister vos séances et enregistrer comme sorties celles qui ont un itinéraire. Les séances sans itinéraire GPS ne sont pas enregistrées. Traceata n’écrit jamais rien dans Apple Health.',
  },
  {
    kind: 'p',
    html: 'Une sortie enregistrée à partir d’une séance est stockée uniquement sur votre iPhone, comme toute autre sortie. Vos données de santé ne nous sont jamais envoyées, ne sont jamais vendues ni utilisées à des fins publicitaires. Comme pour toute sortie, une coordonnée d’une sortie issue d’une séance peut être envoyée à Apple pour la nommer. Traceata n’a pas de serveurs.',
  },
  {
    kind: 'p',
    html: 'L’import automatique est facultatif et désactivé tant que vous ne l’activez pas, un type de séance à la fois. Les séances passées ne sont importées que si vous le choisissez au moment d’activer un type. Une fois activé, iOS peut réveiller Traceata en arrière-plan quand une nouvelle séance est enregistrée, pour que l’app puisse la détecter et l’enregistrer comme sortie. Elle ne vérifie que tant que l’import automatique est activé, et uniquement pour les types de séances que vous avez sélectionnés. Désactiver un type arrête cela pour ce type et conserve les sorties que vous avez déjà.',
  },
  {
    kind: 'p',
    html: 'Vous pouvez modifier ou retirer l’accès à tout moment dans l’app Santé (votre profil, puis Apps) ou dans les Réglages d’iOS, puis Santé, puis Accès aux données et appareils. Supprimer une sortie dans Traceata ne modifie ni ne supprime jamais rien dans Apple Health.',
  },
  { kind: 'h2', text: 'Cartes' },
  {
    kind: 'p',
    html: 'Les images de carte sont chargées depuis Apple Maps et relèvent de la <a href="https://www.apple.com/legal/privacy/">politique de confidentialité d’Apple</a>. Traceata n’envoie pas vos tracés enregistrés.',
  },
  { kind: 'h2', text: 'Dictée, diagnostics et achats' },
  {
    kind: 'p',
    html: 'Dicter une note utilise la reconnaissance vocale de votre iPhone, sur l’appareil. Un fichier de diagnostic, sans positions ni contenu de sortie, ne quitte votre iPhone que si vous l’envoyez. Les achats sont gérés par Apple ; nous ne recevons aucune donnée de paiement.',
  },
  { kind: 'h2', text: 'Partage' },
  {
    kind: 'p',
    html: 'Les exports et la feuille de partage d’iOS n’ont lieu que lorsque vous les touchez. Une fois que vous partagez quelque chose, cette copie relève de l’endroit où vous l’avez envoyée.',
  },
  { kind: 'h2', text: 'Ce site web' },
  {
    kind: 'p',
    html: 'Ce site web (pas l’app) utilise Cloudflare Web Analytics pour compter les visites de façon agrégée : les pages consultées, le site d’origine, ainsi que le pays, le navigateur et le type d’appareil. Cet outil n’utilise aucun cookie, ne stocke rien sur votre appareil, et ne suit ni les visiteurs individuellement ni votre navigation d’un site à l’autre. L’app Traceata ne contient aucun outil de mesure d’audience, de quelque sorte que ce soit.',
  },
  {
    kind: 'p',
    html: 'Si vous choisissez une langue sur ce site web, nous enregistrons ce choix dans le stockage local de votre navigateur, pour que les pages s’ouvrent dans cette langue la prochaine fois. Il reste sur votre appareil et ne nous est jamais envoyé. Vous pouvez le supprimer en effaçant les données de ce site web dans votre navigateur.',
  },
  {
    kind: 'p',
    html: 'Les liens de ce site vers l’App Store indiquent sur quel type de page ils se trouvent, par exemple un outil ou le blog, ou, sur les pages traduites, la langue de la page. Ils ne disent rien de vous. Apple ne nous montre que des totaux : combien de téléchargements ont commencé depuis chaque type de page ou chaque langue.',
  },
  {
    kind: 'p',
    html: 'Les <a href="/tools/">outils gratuits</a> de ce site lisent vos fichiers dans votre navigateur. Les fichiers ne sont jamais envoyés, stockés ni transmis, ni à nous ni à personne d’autre, et rien n’est conservé une fois la page fermée. Pour dessiner une carte, votre navigateur charge des tuiles de carte depuis OpenFreeMap, distribuées via Cloudflare. Ces requêtes révèlent votre adresse IP et la zone de la carte que vous regardez, mais pas vos fichiers. L’outil de position des photos ne charge des tuiles que lorsque vous ouvrez sa carte. L’outil GPX en vidéo dessine la carte dans la vidéo à partir des mêmes tuiles ; la vidéo est créée sur votre appareil et n’est jamais envoyée. L’affiche de voyage dessine elle-même sa carte à partir des frontières intégrées à la page : elle ne charge donc aucune tuile. La visionneuse d’historique des positions détermine sur votre appareil où vous habitez pour trouver les sorties ; elle ne l’affiche jamais et ne l’inclut jamais dans des fichiers. Sa carte ne charge des tuiles que lorsque vous touchez « Afficher sur une carte ». Le calculateur de lumière du jour peut utiliser la position de votre appareil si vous le lui demandez ; la position reste sur votre appareil. Sa carte ne charge des tuiles que lorsque vous touchez « Choisir sur une carte ».',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Enfants' },
  {
    kind: 'p',
    html: 'L’app Traceata ne collecte sciemment de données auprès de personne, y compris des enfants de moins de 13 ans, car elle ne collecte de données auprès de personne.',
  },
  { kind: 'h2', text: 'Modifications' },
  {
    kind: 'p',
    html: 'Si cette politique change un jour, la version mise à jour sera publiée ici avec une nouvelle date d’entrée en vigueur. Compte tenu de la conception de l’app, tout changement consisterait à décrire quelque chose que nous aurions commencé à faire, ce qui serait aussi décrit dans l’app elle-même.',
  },
  { kind: 'h2', text: 'Contact' },
  {
    kind: 'p',
    html: 'Questions sur cette politique : <a href="mailto:support@traceata.com">support@traceata.com</a>',
  },
];

const copy: PrivacyCopy = {
  title: 'Politique de confidentialité — Traceata',
  description: 'Traceata ne collecte rien. La politique de confidentialité complète de l’app Traceata pour iOS.',
  heading: 'Politique de confidentialité de Traceata',
  effective: '<b>Date d’entrée en vigueur :</b> {date}',
  summary:
    'Traceata est un carnet de voyage privé qui garde vos sorties sur votre appareil. Nous n’avons pas de serveurs et ne recevons rien. Certaines fonctions ont besoin d’Apple Maps ou d’OpenStreetMap, et cette page indique exactement ce qui leur est envoyé.',
  blocks,
};

export default copy;
