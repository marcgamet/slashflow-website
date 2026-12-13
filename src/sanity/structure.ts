
import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('SlashFlow Editorial')
    .items([
      S.documentTypeListItem('article').title('Articles'),
      S.documentTypeListItem('contribution').title('Contributions'),
      S.divider(),
      S.documentTypeListItem('author').title('Authors'),
      S.documentTypeListItem('category').title('Categories'),
    ])
