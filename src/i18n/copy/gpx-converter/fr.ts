import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'Convertisseur GPX : KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Convertissez un GPX en KML, KMZ, GeoJSON, TCX ou CSV, et inversement. Gratuit : le fichier est converti dans votre navigateur, jamais envoyé.',

  faqs: [
    {
      q: 'Mon fichier est-il envoyé ?',
      a: 'Non. Le convertisseur lit votre fichier dans votre navigateur, sur votre propre appareil, et y écrit aussi le nouveau fichier. Il n’est jamais envoyé, stocké ni transmis, et rien n’est conservé une fois la page fermée. La seule chose que la page télécharge, c’est le fond de carte, depuis OpenFreeMap.',
    },
    {
      q: 'Peut-il convertir des fichiers FIT ?',
      a: 'Pas encore. Le FIT est un format binaire de Garmin et d’autres fabricants, et le lire demande bien plus de code que les autres formats. L’app Traceata sur iPhone importe les fichiers FIT, ainsi que les GPX et les KML.',
    },
    {
      q: 'Pourquoi mes couleurs KML ont-elles disparu ?',
      a: 'Un fichier KML peut contenir des couleurs, des icônes et des dossiers, mais un tracé en GPX, GeoJSON, TCX ou CSV n’a pas de place pour eux : le convertisseur ne les lit donc pas. Le KML écrit ici a un seul style de ligne, doré, le même pour chaque tracé.',
    },
    {
      q: 'Comment ouvrir un CSV dans Excel avec les bons accents ?',
      a: 'Le CSV est enregistré en UTF-8 avec une indication d’ordre des octets (BOM), qu’Excel et Numbers utilisent pour afficher correctement les accents. Ouvrez-le avec Fichier, Ouvrir, ou faites-le glisser sur l’app. Si Excel affiche encore des caractères étranges, utilisez Données, À partir d’un fichier texte/CSV et choisissez UTF-8.',
    },
    {
      q: 'Qu’est-ce qu’un fichier KMZ ?',
      a: 'Un KMZ est un fichier KML compressé, souvent accompagné d’icônes ou de photos. Google Earth en enregistre. Le convertisseur ouvre le KML qu’il contient, et enregistre un KMZ sous forme de zip contenant seulement un doc.kml.',
    },
    {
      q: 'Pourquoi TCX est-il grisé ?',
      a: 'TCX est un format d’activité, qui demande une heure sur chaque point. Un itinéraire issu d’un outil de planification, ou un fichier qui a perdu ses heures, n’en a pas : TCX est donc désactivé pour lui. GPX, KML, GeoJSON et CSV fonctionnent toujours.',
    },
  ],

  og: {
    title: 'Convertisseur GPX : KML, KMZ, GeoJSON, TCX, CSV, sans envoi',
    description:
      'Déposez un fichier GPS, vérifiez-le sur la carte et enregistrez-le en GPX, KML, KMZ, GeoJSON, TCX ou CSV. Tout se passe dans votre navigateur.',
  },
  tool: {
    name: 'Convertisseur de fichiers GPS Traceata',
    requirements: 'Nécessite un navigateur compatible WebGL pour la carte',
  },
  steps: [
    {
      title: 'Choisissez le fichier.',
      body: 'GPX, KML, KMZ, GeoJSON, TCX ou CSV ; le format est détecté pour vous.',
    },
    { title: 'Vérifiez la carte.', body: 'Elle montre ce qui a été lu.' },
    { title: 'Choisissez le nouveau format.', body: 'Des notes indiquent ce qui ne sera pas repris.' },
    { title: 'Téléchargez.', body: 'Le nouveau fichier est enregistré sur votre appareil.' },
  ],
  privacy: [
    'Le convertisseur lit votre fichier dans votre navigateur. Il n’est jamais envoyé, stocké ni transmis.',
    'Votre fichier d’origine n’est pas modifié. Télécharger enregistre un nouveau fichier.',
    'Pour dessiner la carte, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Le serveur de tuiles voit la zone que vous regardez, jamais votre fichier.',
  ],
  app: {
    heading: 'Rassemblez vos tracés dans un journal de voyage',
    body: 'Traceata, notre app iPhone, importe les fichiers GPX, KML et FIT, et garde chaque sortie sur votre téléphone avec ses photos et ses notes. Sans compte.',
  },
  kicker: 'Convertisseur de fichiers GPS gratuit',
  heading: 'Convertissez GPX, KML, GeoJSON, TCX et CSV.',
  dek: 'Faites passer un tracé d’une app, d’une carte ou d’un tableur à l’autre. Le fichier est converti ici, dans votre navigateur, et ne quitte jamais votre appareil.',
  toolLabel: 'Convertisseur de fichiers GPS',
  howToHeading: 'Comment convertir un fichier GPS',
  dropTitle: 'Déposez un fichier GPS à convertir',
  dropButton: 'Choisir un fichier',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX ou CSV. Votre fichier est lu dans ce navigateur et n’est jamais envoyé.',
  reference: {
    heading: 'Ce que garde chaque format',
    intro:
      'Chaque format garde la ligne d’un tracé. Ils diffèrent par ce qu’ils peuvent contenir d’autre : l’onglet Exporter liste donc ce qui ne sera pas repris avant que vous téléchargiez.',
    /** The table's accessible name (the table scrolls sideways on a phone). */
    regionLabel: 'Ce que garde chaque format',
    formatColumn: 'Format',
    columns: ['Tracés', 'Heures', 'Altitude', 'Points de passage', 'Données de capteurs'],
    yes: 'Oui',
    no: 'Non',
  },
};

export default copy;
