// The words of the blog's frame: the index page, the post template and the post cards. The posts
// themselves are Markdown files in src/content/blog (translations in a folder per language).
const copy = {
  index: {
    title: 'The Traceata blog: trips, how-tos and news',
    description: "How-tos, trip stories and what's new in Traceata, the private trip journal for iPhone.",
    ogTitle: 'The Traceata blog',
    ogDescription: 'Trips, how-tos and news.',
    kicker: 'Blog',
    heading: 'Trips, how-tos and news.',
    dek: "How-tos, trip stories and what's new in Traceata.",
    empty: 'No posts yet.',
    /** On a card of a post that isn't translated yet. */
    inEnglish: 'In English',
  },
  post: {
    back: '← Blog',
    /** `{minutes}` is a number. */
    readTime: '{minutes} min read',
    draft: 'Draft, not published',
    ctaNote: 'Free on the App Store. Keep up to 5 trips free, forever.',
    more: 'More from Traceata',
  },
};

export type BlogCopy = typeof copy;
export default copy;
