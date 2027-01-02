import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Visionneuse et éditeur GPX gratuits, sans envoi | Traceata',
  description:
    'Affichez un fichier GPX sur une carte avec ses statistiques, puis rognez-le, masquez votre domicile ou fusionnez-le. Gratuit, rien n’est envoyé.',

  faqs: [
    {
      q: 'Mon fichier GPX est-il envoyé quelque part ?',
      a: 'Non. Le fichier est lu par votre navigateur, sur votre propre appareil. Il n’est jamais envoyé, stocké ni transmis, et rien n’est conservé une fois la page fermée. La seule chose que la page télécharge, c’est le fond de carte, depuis OpenFreeMap.',
    },
    {
      q: 'Est-ce payant, ou faut-il un compte ?',
      a: 'Non. La visionneuse GPX est gratuite, sans compte et sans limite sur le nombre de fichiers ouverts. Ouvrir un autre fichier remplace simplement celui qui est à l’écran.',
    },
    {
      q: 'Est-ce que ça marche sur iPhone ?',
      a: 'Oui. Touchez Choisir un fichier GPX et sélectionnez-le dans Fichiers, iCloud Drive ou le dossier où vous l’avez enregistré depuis Mail ou AirDrop. Déplacez la carte avec deux doigts : un seul doigt fait toujours défiler la page.',
    },
    {
      q: 'Pourquoi le dénivelé positif est-il plus faible que dans une autre app ?',
      a: 'Chaque app lisse l’altitude à sa façon. Cette visionneuse calcule le dénivelé positif et négatif comme l’app Traceata : elle additionne les écarts entre les points et ignore tout écart de moins de 3 mètres, ce qui filtre le bruit du GPS.',
    },
    {
      q: 'Pourquoi je ne vois ni durée ni vitesse ?',
      a: 'La durée et la vitesse demandent une heure sur chaque point. Les fichiers créés par des outils de planification ou des générateurs d’itinéraires n’ont souvent que des positions : la visionneuse affiche alors la distance et l’altitude, sans la durée ni la vitesse.',
    },
    {
      q: 'Puis-je modifier un fichier GPX ici ?',
      a: 'Oui. L’onglet Rogner coupe le début et la fin du tracé, masque tout ce qui se trouve près de votre domicile ou de votre point d’arrivée, et supprime les heures ou la fréquence cardiaque. L’onglet Nettoyer retire les pics GPS et les amas de points des longs arrêts, et peut ramener le tracé sous une limite de points. L’onglet Diviser coupe un long tracé en jours, en étapes ou en parts égales. L’onglet Photos place vos photos sur le tracé selon l’heure et peut les ajouter comme points de passage. Chaque modification peut être annulée, et Télécharger le GPX enregistre le résultat dans un nouveau fichier.',
    },
    {
      q: 'Puis-je faire une vidéo de mon tracé ?',
      a: 'Oui. L’onglet Vidéo transforme le tracé en MP4 où l’itinéraire se dessine sur la carte, avec la distance, la durée et le dénivelé qui défilent. Elle est créée dans votre navigateur et rien n’est envoyé.',
    },
    {
      q: 'Puis-je voir mes photos sur le tracé ?',
      a: 'Oui. Ajoutez des photos JPEG dans l’onglet Photos. Chacune est placée là où vous étiez quand vous l’avez prise, d’après l’heure, comme le fait l’app Traceata. Vos photos ne sont ni envoyées ni modifiées.',
    },
    {
      q: 'Puis-je fusionner des fichiers GPX ici ?',
      a: 'Oui. Déposez plusieurs fichiers ensemble, ou ouvrez-en un et ajoutez les autres avec l’onglet Fusionner. Ils sont classés par ordre chronologique, vous choisissez comment les relier, et Télécharger le GPX enregistre toute la sortie dans un seul fichier.',
    },
    {
      q: 'Le fichier d’origine est-il modifié ?',
      a: 'Non. Rien n’est jamais réécrit dans votre fichier. Télécharger le GPX enregistre une nouvelle copie, et celui que vous avez ouvert reste exactement tel qu’il était.',
    },
    {
      q: 'Peut-elle ouvrir des fichiers KML, FIT ou TCX ?',
      a: 'Oui pour KML, KMZ, GeoJSON, TCX et CSV : ils s’ouvrent comme un GPX, et Exporter les enregistre dans un autre format. Le FIT n’est pas encore pris en charge ; l’app Traceata sur iPhone importe les fichiers FIT.',
    },
    {
      q: 'Quelle taille de fichier peut-elle ouvrir ?',
      a: 'Jusqu’à 100 MB, la même limite que l’app Traceata. Une randonnée d’une journée s’ouvre aussitôt ; un fichier avec des semaines de points peut prendre quelques secondes sur un téléphone.',
    },
  ],

  og: {
    title: 'Visionneuse GPX gratuite : votre tracé sur une carte, sans envoi',
    description:
      'Déposez un fichier GPX pour voir l’itinéraire, la distance, la durée, la vitesse, le dénivelé et l’altitude. Tout se passe dans votre navigateur.',
  },
  tool: {
    name: 'Visionneuse et éditeur GPX Traceata',
    requirements: 'Nécessite un navigateur compatible WebGL pour la carte',
  },
  steps: [
    {
      title: 'Choisissez le fichier.',
      body: 'Déposez un fichier .gpx dans le cadre ci-dessus, ou choisissez-en un (les fichiers KML, KMZ, GeoJSON, TCX et CSV s’ouvrent aussi). Sur iPhone, il s’ouvre depuis Fichiers : les fichiers GPX enregistrés depuis Mail, AirDrop ou iCloud Drive fonctionnent.',
    },
    {
      title: 'Voyez-le sur la carte.',
      body: 'Chaque tracé et chaque itinéraire a sa propre couleur, les itinéraires en pointillés. Le repère rond marque le départ et le drapeau l’arrivée. Touchez l’épingle d’un point de passage pour lire son nom et sa note.',
    },
    {
      title: 'Lisez le panneau.',
      body: 'La distance, la durée, la vitesse, le dénivelé et les points le plus haut et le plus bas se trouvent dans le panneau d’infos. Sur téléphone, faites-le glisser vers le haut pour en voir plus, ou vers le bas pour agrandir la carte. Parcourez les graphiques de vitesse et d’altitude pour voir où s’est déroulée chaque partie de la sortie.',
    },
    {
      title: 'Modifiez-le si besoin.',
      body: 'Utilisez les onglets en haut du panneau pour rogner le fichier, nettoyer les pics GPS, le diviser en jours ou en étapes, le fusionner avec d’autres ou l’exporter en KML, GeoJSON, TCX ou CSV. Chaque modification peut être annulée, et Télécharger le GPX enregistre le résultat.',
    },
    {
      title: 'Ouvrez le suivant.',
      body: 'Un nouveau fichier remplace celui qui est à l’écran. Pour réunir plusieurs fichiers, déposez-les ensemble ou utilisez l’onglet Fusionner ; vous pouvez aussi ajouter vos photos pour les voir sur l’itinéraire. Rien n’est enregistré.',
    },
  ],
  privacy: [
    'La plupart des visionneuses GPX en ligne envoient votre fichier sur leur serveur pour l’afficher. Pas celle-ci : le fichier est lu par votre navigateur, sur votre appareil, et disparaît quand vous fermez la page. Pas de compte, pas de cookies, aucune copie conservée.',
    'Pour dessiner les rues et le relief, votre navigateur télécharge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Comme pour tout site web, le serveur de tuiles voit votre adresse IP et la partie de la carte que vous regardez, mais jamais votre tracé.',
  ],
  app: {
    heading: 'Gardez vos sorties avec vos photos',
    body: 'Traceata, notre app iPhone, importe les fichiers GPX, KML et FIT ainsi que les entraînements Apple Health (<a href="/blog/import-gpx-fit-apple-health/">comment importer vos anciennes sorties</a>), et place sur l’itinéraire les photos que vous avez prises. Comme cette visionneuse, elle garde tout sur votre appareil.',
  },
  kicker: 'Visionneuse et éditeur GPX gratuits',
  heading: 'Affichez et modifiez un fichier GPX, sans l’envoyer.',
  dek: 'Déposez un fichier GPX pour voir l’itinéraire, ses chiffres et ses graphiques, puis rognez-le, masquez votre domicile et téléchargez une copie propre. Votre fichier est lu ici même, dans votre navigateur, et ne quitte jamais votre appareil.',
  toolLabel: 'Espace de travail GPX',
  howToHeading: 'Comment afficher un fichier GPX',
  reference: {
    heading: 'Ce que signifient les chiffres',
    intro:
      'La visionneuse calcule chaque chiffre comme l’app Traceata lorsqu’elle importe un GPX : un fichier affiche donc les mêmes valeurs ici et dans l’app. Tous les tracés, segments et itinéraires du fichier comptent comme une seule sortie.',
    rows: [
      {
        label: 'Distance',
        body: 'La distance entre chaque paire de points, mesurée à la surface de la Terre, additionnée.',
      },
      { label: 'Durée', body: 'De l’heure du premier point à celle du dernier. Il faut une heure sur chaque point.' },
      { label: 'Vitesse moyenne', body: 'La distance divisée par la durée.' },
      {
        label: 'Vitesse max.',
        body: 'Le passage le plus rapide de 5 à 10 secondes, une fois les sauts GPS écartés, pour qu’un seul mauvais point ne puisse pas afficher 300 km/h.',
      },
      {
        label: 'Dénivelé positif et négatif',
        body: 'Les montées et descentes entre les points, sans les écarts de moins de 3 mètres, qui sont surtout du bruit GPS.',
      },
      { label: 'Point haut et point bas', body: 'L’altitude la plus haute et la plus basse du fichier.' },
      {
        label: 'Superposition sur la carte',
        body: 'Colore l’itinéraire selon la vitesse (de rapide à l’arrêt, sur une échelle pour la marche, le vélo ou la voiture) ou selon l’altitude. Il faut des heures ou des altitudes dans le fichier.',
      },
    ],
  },
};

export default copy;
