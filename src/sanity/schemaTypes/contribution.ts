
import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'contribution',
  title: 'Contribution',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Idea or topic',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'contributor',
      title: 'Contributor',
      type: 'reference',
      to: [{ type: 'author' }],
    }),
    defineField({
      name: 'category',
      title: 'Operational category',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'insight',
      title: 'Your insight or experience',
      description: 'Share your knowledge. No need to write a complete article.',
      type: 'text',
      rows: 12,
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'sources',
      title: 'Sources and references',
      type: 'array',
      of: [{ type: 'url' }],
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'submitted',
      options: {
        list: [
          { title: 'Submitted', value: 'submitted' },
          { title: 'Selected', value: 'selected' },
          { title: 'In production', value: 'production' },
          { title: 'Completed', value: 'completed' },
        ],
      },
    }),
    defineField({
      name: 'relatedArticle',
      title: 'Resulting article',
      type: 'reference',
      to: [{ type: 'article' }],
    }),
  ],
})
