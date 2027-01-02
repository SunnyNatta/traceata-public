// The 404 page. GitHub Pages serves one 404 page for every address, so it is built in English only.
const copy = {
  title: 'Page not found | Traceata',
  description: "This page doesn't exist. Here are the pages that do.",
  kicker: 'Error 404',
  heading: "This page doesn't exist.",
  dek: "The address may have a typo, or the page may have moved or been removed. These are the pages you're most likely looking for.",
  home: 'Go to the home page',
  routesHeading: 'Where to go from here',
  /** One tile per page, keyed as the page lists them. */
  routes: {
    home: { title: 'Home', text: 'What Traceata is and how to get it.' },
    about: { title: 'About Traceata', text: 'A private trip journal for your iPhone.' },
    record: { title: 'Record a trip', text: 'Start, pause and finish a trip, step by step.' },
    tripVideo: { title: 'Trip videos with your photos', text: 'Your route draws itself and photos pop up along it.' },
    journal: { title: 'A private trip journal', text: 'No account, no cloud, no feed.' },
    import: { title: 'Import GPX, FIT and Apple Health', text: 'Bring your old trips with you.' },
    multiDay: { title: 'Record a multi-day trip', text: 'Days on the road without draining the battery.' },
    privacy: { title: 'Privacy policy', text: 'We collect nothing.' },
  },
};

export type NotFoundCopy = typeof copy;
export default copy;
