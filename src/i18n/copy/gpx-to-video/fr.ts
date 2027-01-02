import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'GPX en vidéo : animez votre itinéraire, gratuit | Traceata',
  description:
    'Transformez un fichier GPX en vidéo de sortie : l’itinéraire se dessine sur la carte pendant que distance, durée et dénivelé défilent. Gratuit.',
  faqs: [
    {
      q: 'Mon fichier GPX est-il envoyé pour créer la vidéo ?',
      a: 'Non. Votre navigateur lit le fichier et dessine chaque image sur votre appareil. Seul le fond de carte est téléchargé, depuis OpenFreeMap.',
    },
    {
      q: 'Qu’est-ce que j’obtiens ?',
      a: 'Un fichier MP4 en 720p ou 1080p, vertical, carré ou large, de 15, 30 ou 60 secondes, prêt pour Instagram, TikTok, YouTube ou un message.',
    },
    {
      q: 'Est-ce que ça marche sur iPhone et Android ?',
      a: 'Oui, dans une version récente de Safari, Chrome, Edge ou Firefox. Un téléphone met un peu plus de temps qu’un ordinateur pour créer la vidéo.',
    },
    {
      q: 'Mon fichier n’a pas d’heures. Peut-il quand même devenir une vidéo ?',
      a: 'Oui. L’itinéraire se dessine alors à vitesse régulière sur toute sa longueur, et la durée n’apparaît pas dans les statistiques.',
    },
    {
      q: 'Pourquoi y a-t-il un crédit de carte dans le coin ?',
      a: 'La carte est faite à partir des données OpenStreetMap, dont la licence demande de les créditer partout où la carte est montrée, vidéo comprise.',
    },
  ],
  og: {
    title: 'GPX en vidéo : animez votre itinéraire dans le navigateur',
    description:
      'Déposez un fichier GPX et obtenez un MP4 où l’itinéraire se dessine sur la carte pendant que la distance, la durée et le dénivelé défilent. Rien n’est envoyé.',
  },
  tool: {
    name: 'Traceata : GPX en vidéo',
    requirements: 'Nécessite un navigateur compatible WebGL et l’encodage vidéo WebCodecs',
  },
  steps: [
    {
      title: 'Ouvrez le tracé.',
      body: 'Déposez un fichier GPX, ou un KML, TCX ou GeoJSON. Ajoutez des photos dans l’onglet Photos si vous voulez les voir dans la vidéo.',
    },
    {
      title: 'Choisissez le format et la durée.',
      body: 'Vertical pour les stories, carré pour un fil, large pour un écran. 15, 30 ou 60 secondes, en 720p ou 1080p.',
    },
    {
      title: 'Créez-la et enregistrez le MP4.',
      body: 'Votre navigateur dessine chaque image et enregistre un MP4 que vous pouvez publier partout. Rien n’est envoyé.',
    },
  ],
  privacy: [
    'Votre tracé et vos photos sont lus dans votre navigateur. La vidéo est créée sur votre appareil, et rien n’est envoyé, stocké ni transmis.',
    'Pour dessiner la carte, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Le serveur de tuiles voit la zone que vous regardez, jamais vos fichiers.',
  ],
  app: {
    heading: 'Envie de cartes satellite et de photos choisies pour vous ?',
    body: 'L’app Traceata sur iPhone enregistre la sortie, retrouve vos photos d’après la date et le lieu, et crée la vidéo avec des cartes satellite, vos notes et jusqu’à la 4K. Gardez jusqu’à 5 sorties gratuitement. <a href="/trip-video/">Voir les vidéos de sortie dans l’app</a>.',
  },
  kicker: 'Outil gratuit',
  heading: 'Transformez un fichier GPX en vidéo de sortie',
  dek: 'L’itinéraire se dessine sur la carte pendant que la distance, la durée et le dénivelé défilent. Vos photos peuvent apparaître là où vous les avez prises. Tout est créé dans votre navigateur, et rien n’est envoyé.',
  toolLabel: 'GPX en vidéo',
  howToHeading: 'Comment transformer un fichier GPX en vidéo',
  dropTitle: 'Déposez un fichier GPX pour créer une vidéo',
  dropButton: 'Choisir un fichier GPX',
};

export default copy;
