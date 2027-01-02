import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Supprimer la position de vos photos, gratuit et privé | Traceata',
  description:
    'Voyez quelles photos révèlent où elles ont été prises et retirez leur position GPS avant de les partager. Dans votre navigateur, sans envoi.',
  faqs: [
    {
      q: 'Mes photos sont-elles envoyées ?',
      a: 'Non. L’outil lit vos photos dans votre navigateur, sur votre propre appareil. Elles ne sont jamais envoyées, stockées ni transmises, et rien n’est conservé une fois la page fermée. La seule chose que la page peut télécharger, c’est le fond de carte, et seulement si vous ouvrez la carte.',
    },
    {
      q: 'Retirer la position réduit-il la qualité ?',
      a: 'Non. L’image est copiée telle quelle, octet par octet. Rien n’est décodé ni recompressé : la copie nettoyée est identique à l’original. Seules les données cachées autour de l’image sont supprimées.',
    },
    {
      q: 'Instagram, WhatsApp et les autres ne retirent-ils pas déjà la position ?',
      a: 'Certains oui, d’autres non, et cela peut changer. Les photos envoyées comme fichiers ou documents, par e-mail, ou sous forme de lien vers un dossier dans le cloud gardent en général leur position. En cas de doute, faites d’abord une copie ici.',
    },
    {
      q: 'Les photos que je choisis sur iPhone ont-elles encore leur position ?',
      a: 'Cela dépend de votre iPhone et de votre version d’iOS, et de l’endroit où vous les choisissez : la photothèque Photos ou Fichiers. Ajoutez une photo et regardez la liste : si elle affiche le badge Position, la photo contient encore son lieu. Si l’outil indique que les photos HEIC ne peuvent pas être lues, exportez d’abord la photo en JPEG (Réglages › Appareil photo › Formats › Le plus compatible).',
    },
    {
      q: 'Peut-il lire les photos HEIC ?',
      a: 'Pas encore. Seules les photos JPEG sont prises en charge pour l’instant. Sur iPhone, Réglages › Appareil photo › Formats › Le plus compatible enregistre les nouvelles photos en JPEG, et le partage depuis Photos peut exporter un JPEG.',
    },
    {
      q: 'Que contiennent encore les données cachées d’une photo ?',
      a: 'La date et l’heure, l’appareil et l’objectif, les réglages d’exposition, et souvent une petite image d’aperçu. Certaines apps ajoutent une description, le nom d’une ville ou d’un lieu, et une mention du logiciel. Choisissez Toutes les données cachées pour tout supprimer ; l’image, son profil colorimétrique et son orientation sont conservés.',
    },
  ],
  og: {
    title: 'Voyez où vos photos ont été prises, et effacez-le',
    description:
      'Vérifiez si vos photos cachent une position et créez des copies sans elle. Tout se passe dans votre navigateur : les photos ne quittent jamais votre appareil.',
  },
  tool: {
    name: 'Outil Traceata pour retirer la position des photos',
  },
  steps: [
    { title: 'Ajoutez les photos.', body: 'Déposez des photos JPEG ci-dessus, ou choisissez-les.' },
    {
      title: 'Voyez celles qui vous trahissent.',
      body: 'Les photos avec une position sont listées en premier. Ouvrez la carte pour voir les lieux.',
    },
    {
      title: 'Choisissez ce que vous supprimez.',
      body: 'La position seulement garde la date et l’appareil ; Toutes les données cachées supprime tout.',
    },
    {
      title: 'Téléchargez les copies.',
      body: 'Vos originaux ne sont pas modifiés. Sur iPhone, Enregistrer ou partager remet les copies dans Photos.',
    },
  ],
  privacy: [
    'Vos photos sont lues dans votre navigateur. Elles ne sont jamais envoyées, stockées ni transmises.',
    'Les images sont copiées à l’identique : rien n’est recompressé, donc aucune perte de qualité.',
    'La carte reste désactivée tant que vous ne l’ouvrez pas. Quand vous l’ouvrez, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a> pour les lieux où vos photos ont été prises. Le serveur de tuiles voit ces zones, jamais vos photos.',
  ],
  app: {
    heading: 'Vos photos sur l’itinéraire, en toute confidentialité',
    body: 'Traceata, notre app iPhone, place les photos que vous avez prises sur l’itinéraire de chaque sortie et les garde sur votre téléphone. Rien n’est envoyé, et c’est vous qui décidez de ce que vous partagez.',
  },
  kicker: 'Outil gratuit pour supprimer la position des photos',
  heading: 'Voyez où une photo a été prise, et effacez-le.',
  dek: 'Les téléphones inscrivent le lieu dans chaque photo. Vérifiez vos photos avant de les publier ou de les envoyer, et créez des copies sans la position. Vos photos sont lues ici, dans votre navigateur, et ne quittent jamais votre appareil.',
  toolLabel: 'Retirer la position des photos',
  howToHeading: 'Comment supprimer la position de vos photos',
  /** The line under the tool; the link goes to the photo geotagger. */
  reference:
    'Vous voulez plutôt ajouter une position ? <a href="/geotag-photos/">Géolocalisez vos photos à partir d’un tracé GPX</a>.',
};

export default copy;
