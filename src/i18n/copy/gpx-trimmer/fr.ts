import type { GpxTrimmerCopy } from './en';

const copy: GpxTrimmerCopy = {
  title: 'Rogner un GPX : couper un tracé, masquer son domicile | Traceata',
  description:
    'Coupez le début et la fin d’un tracé GPX, masquez les abords de votre domicile et retirez les heures. Gratuit, dans votre navigateur, sans envoi.',
  faqs: [
    {
      q: 'Mon fichier GPX est-il envoyé ?',
      a: 'Non. L’outil lit votre fichier dans votre navigateur, sur votre propre appareil. Il n’est jamais envoyé, stocké ni transmis, et rien n’est conservé une fois la page fermée. La seule chose que la page télécharge, c’est le fond de carte, depuis OpenFreeMap.',
    },
    {
      q: 'La fréquence cardiaque et la cadence sont-elles conservées ?',
      a: 'Oui, sauf si vous activez Données des capteurs et de l’appareil. La fréquence cardiaque, la cadence et les autres extensions restent sur chaque point conservé, exactement comme elles avaient été écrites.',
    },
    {
      q: 'Pourquoi ma zone de confidentialité n’est-elle pas centrée sur mon domicile ?',
      a: 'Le centre de la zone est décalé un peu au hasard, d’un quart à la moitié de son rayon, pour que le trou dans votre tracé ne désigne pas directement votre porte d’entrée. La carte montre la zone qui sera masquée.',
    },
    {
      q: 'Puis-je rogner un itinéraire planifié ?',
      a: 'Pas encore. L’outil coupe les tracés enregistrés, et les itinéraires planifiés du fichier restent tels quels.',
    },
    {
      q: 'Les autres apps accepteront-elles le fichier rogné ?',
      a: 'Le fichier rogné est un fichier GPX 1.1 standard, et il garde les espaces de noms et les extensions de l’original. Nous ne promettons rien sur la façon dont un autre service le lit.',
    },
    {
      q: 'Quelle taille de fichier peut-il ouvrir ?',
      a: 'Jusqu’à 100 MB, la même limite que l’app Traceata. Une randonnée d’une journée s’ouvre aussitôt ; un fichier avec des semaines de points peut prendre quelques secondes sur un téléphone.',
    },
  ],
  og: {
    title: 'Rogner un GPX : coupez un tracé et masquez votre domicile',
    description:
      'Déposez un fichier GPX, coupez son début et sa fin, masquez votre domicile et téléchargez une copie propre. Tout se passe dans votre navigateur.',
  },
  tool: {
    name: 'Outil Traceata pour rogner un GPX',
    requirements: 'Nécessite un navigateur compatible WebGL pour la carte',
  },
  steps: [
    { title: 'Choisissez le fichier.', body: 'Déposez un fichier .gpx ci-dessus, ou choisissez-en un.' },
    {
      title: 'Choisissez ce que vous gardez.',
      body: 'Déplacez les curseurs Garder de et à. La carte montre en doré ce qui reste.',
    },
    {
      title: 'Masquez vos lieux.',
      body: 'Activez une zone de confidentialité au départ ou à l’arrivée. Tout ce qui se trouve à proximité est supprimé, même si le tracé y repasse plus tard.',
    },
    {
      title: 'Appliquez et téléchargez.',
      body: 'Appliquez la coupe, vérifiez les chiffres, puis utilisez Télécharger le GPX. Votre fichier d’origine n’est pas modifié.',
    },
  ],
  privacy: [
    'L’outil lit votre fichier dans votre navigateur. Il n’est jamais envoyé, stocké ni transmis.',
    'Les zones de confidentialité sont décalées un peu au hasard, pour que le trou dans votre tracé ne désigne pas leur centre.',
    'Pour dessiner la carte, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Le serveur de tuiles voit la zone que vous regardez, jamais votre fichier.',
  ],
  app: {
    heading: 'Enregistrez des sorties qui restent privées',
    body: 'Traceata, notre app iPhone, garde chaque sortie sur votre appareil : pas de compte, pas de copie dans le cloud. Elle importe les fichiers GPX, KML et FIT, et c’est vous qui choisissez ce que vous partagez.',
  },
  kicker: 'Outil gratuit pour rogner un GPX',
  heading: 'Rognez un tracé GPX et masquez votre domicile.',
  dek: 'Coupez le début et la fin d’un tracé, masquez tout ce qui se trouve près de chez vous et téléchargez un GPX propre à partager. Votre fichier est lu ici, dans votre navigateur, et ne quitte jamais votre appareil.',
  toolLabel: 'Rogner un GPX',
  howToHeading: 'Comment rogner un fichier GPX',
  dropTitle: 'Déposez un fichier GPX à rogner',
  dropButton: 'Choisir un fichier GPX',
};

export default copy;
