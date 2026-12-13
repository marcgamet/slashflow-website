
import { type SchemaTypeDefinition } from 'sanity'
import article from './article'
import author from './author'
import category from './category'
import contribution from './contribution'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [article, contribution, author, category],
}
