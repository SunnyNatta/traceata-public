import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual è una buona app privata per registrare i giri in moto su iPhone?',
    a: 'Traceata registra i tuoi giri senza account e li conserva sul tuo iPhone. Ogni giro viene salvato con percorso, distanza, tempo, velocità e altitudine, e le foto scattate lungo la strada compaiono sulla mappa dove le hai scattate.',
  },
  {
    q: 'Continua a registrare mentre uso un’app di navigazione?',
    a: 'Sì. Premi Registra e metti via il telefono. Con la posizione impostata su Sempre, Traceata registra in background, dietro qualsiasi app di navigazione, e mostra il giro sulla schermata di blocco e nella Dynamic Island.',
  },
  {
    q: 'Posso pianificare un giro e seguirlo?',
    a: 'Sì. Imposta le tappe e Traceata calcola il percorso stradale con Apple Maps; seguilo svolta per svolta mentre registri. Una volta calcolato il percorso, la navigazione funziona anche offline. Puoi anche importare un percorso da un file GPX, KML o FIT. Puoi conservare gratis 5 percorsi pianificati.',
  },
  {
    q: 'Fin dove arrivo con un pieno?',
    a: 'Stai pianificando un lungo giro in zone deserte? Prova il calcolatore di autonomia, che calcola la tua autonomia da serbatoio, consumo e riserva, e dove fare rifornimento lungo un GPX del tuo percorso.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Apri il calcolatore di autonomia' },
  },
  {
    q: 'Posso creare un video del mio giro?',
    a: 'Sì. Ogni giro può diventare un breve video in cui il percorso si disegna da solo e le tue foto compaiono dove le hai scattate, creato sul tuo iPhone. Un video gratuito è verticale, dura 15 secondi ed è in 1080p; lo sblocco aggiunge i formati quadrato e panoramico, fino a 60 secondi, il 4K e le mappe satellitari.',
  },
  {
    q: 'Come registro un tour in moto di una settimana?',
    a: 'Usa un’Avventura di più giorni. Registra l’intero tour come un unico viaggio, con una linea più approssimativa, consumando circa il 5% di batteria al giorno quando resti fermo. Per una giornata che vuoi in pieno dettaglio, registrala come giro a sé con Moto turismo o Moto avventura.',
  },
  {
    q: 'Posso esportare i miei giri?',
    a: 'Sì. Esporta qualsiasi giro in GPX, KML o FIT, gratis, oppure fai il backup di tutto in un file che conservi tu.',
  },
  {
    q: 'È gratis?',
    a: 'Puoi conservare gratis fino a 5 giri, per sempre. Un unico pagamento sblocca giri, percorsi e video completi senza limiti. Nessun abbonamento.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'App privata per registrare i giri in moto su iPhone | Traceata',
  description:
    'Registra i tuoi giri in moto su iPhone senza account: percorso, velocità e foto sulla mappa, video dei giri ed esportazione GPX. Tutto resta sul telefono.',
  og: {
    title: 'Un’app privata per registrare i giri in moto su iPhone',
    description:
      'Registra i giri dietro la tua app di navigazione, vedi le foto sul percorso e trasforma un giro in un video. Nessun account.',
  },
  heroAlt:
    'La pagina di un viaggio in Traceata per un giro in moto di 209 km tra gli Ontario Highlands, con tre foto della moto fissate lungo il percorso oltre l’Algonquin Park',
  kicker: 'Giri in moto',
  h1: 'Un registro privato dei giri per la tua moto.',
  dek: 'Registra un giro, metti via il telefono e, a casa, ritrovi il percorso su una mappa con le foto scattate proprio dove le hai scattate. Traceata conserva ogni giro sul tuo iPhone, senza account e senza feed.',
  activityShotAlt:
    'Il selettore di attività di Traceata su Motori e powersport: Moto avventura, Enduro, Moto turismo, Auto / road trip overland',
  activitiesIntro:
    'Traceata ha attività pensate per la moto. Scegline una in Registra: stabilisce quanto da vicino viene seguito il giro.',
  activities: [
    { name: 'Moto turismo', detail: 'lunghe distanze su statali, strade panoramiche e asfalto.' },
    { name: 'Moto avventura (ADV)', detail: 'guida dual-sport tra asfalto, sterrato e trail.' },
    {
      name: 'Avventura di più giorni',
      detail: 'un tour di giorni o settimane come un unico viaggio, con pochissima batteria.',
    },
  ],
  stepsHeading: 'Com’è un giro',
  steps: [
    '<b>Pianificalo, se vuoi.</b> Imposta le tappe nella scheda Piani: Traceata calcola il percorso stradale con Apple Maps. Oppure importa un percorso da un file GPX.',
    '<b>Tocca Registra e parti.</b> Imposta la posizione su Sempre, metti il telefono nel supporto o in tasca e apri la tua app di navigazione, se ne usi una. Traceata continua a registrare dietro di essa.',
    '<b>Dai un’occhiata quando vuoi.</b> Un grande tachimetro, una bussola, il tempo in viaggio o la mappa dal vivo, e il giro sulla schermata di blocco e nella Dynamic Island. Stai seguendo un piano? Il banner di svolta mostra la prossima svolta.',
    '<b>Fermati per le foto.</b> Scattale con qualsiasi app fotocamera. Tocca Aggiungi nota per fissare un pensiero in quel punto.',
    '<b>Tocca Termina.</b> Il giro è salvato: percorso colorato in base alla velocità, distanza, tempo, altitudine e le tue foto dove le hai scattate.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Se arrivi da REVER',
      text: 'Un confronto onesto, e come portare i tuoi giri.',
    },
    {
      href: '/scenic-alternative/',
      title: 'Se arrivi da Scenic',
      text: 'Importazione ed esportazione GPX gratis, senza account.',
    },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Tour di più giorni',
      text: 'Una settimana in moto come un unico viaggio.',
    },
  ],
  ride: {
    alt: 'Registrazione di notte: una mappa 3D con un banner di svolta che indica Turn right onto Fv63 in 100 m, l’orario di arrivo e i pulsanti Pausa e Aggiungi nota',
    heading: 'Fatto per guidare',
    body: 'Traceata registra in background da Registra a Termina, con il GPS sempre attivo, così la linea segue ogni curva. Se iOS chiude l’app, la registrazione riprende dall’ultimo punto salvato. Seguendo un percorso pianificato, il banner di svolta e l’orario di arrivo restano sullo schermo, e il percorso funziona anche offline una volta calcolato.',
  },
  home: {
    alt: 'La pagina del giro scorsa fino alle foto: la moto accanto a un guardrail sopra un lago, poi parcheggiata davanti a una chiesa di campagna bianca, e la distanza del giro di 209,3 km',
    heading: 'A casa, tutto il giro',
    body: 'Apri il giro e le tue foto sono già lì, nell’ordine delle tue soste: il lago, la chiesa, l’ultimo rifornimento. Scorri lungo i profili di velocità e altitudine per vedere qualsiasi punto del giro. Trasforma il giro in un <a href="/trip-video/">video</a> o in una serie di foto da inviare, oppure esportalo in GPX.',
  },
};

export default copy;
