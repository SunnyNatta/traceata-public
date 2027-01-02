import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Géolocaliser des photos avec un tracé GPX, gratuit | Traceata',
  description:
    'Ajoutez une position GPS aux photos de votre appareil en faisant correspondre leur heure à votre tracé GPX. Gratuit et privé : tout reste dans le navigateur.',
  faqs: [
    {
      q: 'Mes photos sont-elles envoyées ?',
      a: 'Non. Les photos et le tracé sont lus dans votre navigateur, sur votre propre appareil. Ils ne sont jamais envoyés, stockés ni transmis, et rien n’est conservé une fois la page fermée. La seule chose que la page télécharge, c’est le fond de carte, depuis OpenFreeMap.',
    },
    {
      q: 'L’horloge de mon appareil photo était fausse. Que faire ?',
      a: 'Choisissez le fuseau horaire sur lequel l’horloge de l’appareil était réglée. Si elle avançait ou retardait, indiquez de combien de minutes et de secondes, ou touchez Cette photo a été prise ici sur une photo et choisissez son emplacement sur le tracé : la correction en découle, et toutes les photos se décalent avec elle.',
    },
    {
      q: 'Pourquoi certaines photos sont-elles loin du tracé ?',
      a: 'Chaque photo va au point du tracé le plus proche de son heure. Une photo prise avant le début du tracé, après sa fin ou pendant une coupure de l’enregistrement arrive au point le plus proche, et sa ligne indique de combien elle s’en écarte. Vérifiez d’abord le fuseau horaire et l’horloge de l’appareil.',
    },
    {
      q: 'Est-ce que ça marche avec les photos RAW ou HEIC ?',
      a: 'Pas encore. Seules les photos JPEG sont prises en charge pour l’instant. Sur iPhone, Réglages › Appareil photo › Formats › Le plus compatible enregistre les nouvelles photos en JPEG, et le partage depuis Photos peut exporter un JPEG.',
    },
    {
      q: 'Lightroom et Google Photos verront-ils la position ?',
      a: 'La position est écrite en données GPS EXIF standard, là où les autres appareils photo et téléphones la placent : les apps qui lisent la position d’une photo la liront. Seule la position est ajoutée : l’image est copiée à l’identique, et vos propres champs de date et d’heure restent tels quels.',
    },
    {
      q: 'En ai-je besoin si j’utilise Traceata ?',
      a: 'Non. Traceata, notre app iPhone, place les photos que vous avez prises sur l’itinéraire de chaque sortie d’après l’heure, même les photos sans position, et les garde sur votre téléphone.',
    },
  ],
  og: {
    title: 'Géolocalisez vos photos avec un tracé GPX, dans le navigateur',
    description:
      'Faites correspondre les photos de votre appareil à votre tracé GPX d’après l’heure et téléchargez des copies où le lieu est inscrit. Rien n’est envoyé.',
  },
  tool: {
    name: 'Outil Traceata pour géolocaliser des photos',
    requirements: 'Nécessite un navigateur compatible WebGL pour la carte',
  },
  steps: [
    { title: 'Ouvrez le tracé.', body: 'Déposez un fichier .gpx ci-dessus, ou choisissez-en un.' },
    { title: 'Ajoutez les photos.', body: 'Choisissez des photos JPEG de votre appareil photo.' },
    {
      title: 'Accordez les horloges.',
      body: 'Choisissez le fuseau horaire de l’appareil, ou touchez l’emplacement d’une photo sur le tracé pour régler la correction.',
    },
    {
      title: 'Téléchargez.',
      body: 'Des copies avec la position inscrite ; vos originaux ne sont pas modifiés.',
    },
  ],
  privacy: [
    'Vos photos et votre tracé sont lus dans votre navigateur et ne sont jamais envoyés.',
    'Les images sont copiées à l’identique : rien n’est recompressé.',
    'Pour dessiner la carte, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Le serveur de tuiles voit la zone que vous regardez, jamais vos fichiers.',
  ],
  app: {
    heading: 'Vos photos sur l’itinéraire, automatiquement',
    body: 'Traceata, notre app iPhone, place vos photos sur l’itinéraire de chaque sortie d’après l’heure, même les photos sans position, et les garde sur votre téléphone. Sans compte.',
  },
  kicker: 'Outil gratuit pour géolocaliser des photos',
  heading: 'Placez les photos de votre appareil sur la carte.',
  dek: 'Votre appareil photo sait quand chaque photo a été prise ; votre tracé GPX sait où vous étiez. Faites-les correspondre, et inscrivez le lieu dans des copies de vos photos. Tout se passe ici, dans votre navigateur.',
  toolLabel: 'Géolocaliser des photos',
  howToHeading: 'Comment géolocaliser des photos à partir d’un fichier GPX',
  dropTitle: 'Déposez d’abord votre tracé GPX',
  dropButton: 'Choisir un fichier GPX',
};

export default copy;
