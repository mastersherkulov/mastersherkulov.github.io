/** Describes the page to search engines and AI assistants with schema.org nodes. */
export function useStructuredData(...nodes: object[]) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes })

  useHead({
    // Escaped, so a text from the profile can never close the script element.
    script: [{ type: 'application/ld+json', innerHTML: json.replaceAll('<', '\\u003c') }],
  })
}
