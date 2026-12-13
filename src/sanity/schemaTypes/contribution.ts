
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
      name: 'industry',
      title: 'Industry',
      type: 'string',
      options: {
        list: [
          { title: 'General AI Adoption', value: 'ai-adoption' },
          { title: 'Supply Chain', value: 'supply-chain' },
          { title: 'Hospitality', value: 'hospitality' },
          { title: 'Healthcare', value: 'healthcare' },
        ],
      },
    }),

    defineField({
      name: 'category',
      title: 'Topic',
      type: 'reference',
      to: [{ type: 'category' }],
      options: {
        filter: ({ document }) => {
          const industry = document?.industry
          if (!industry) {
            return { filter: '_id == $id', params: { id: '__none__' } }
          }
          return {
            filter: 'industry == $industry',
            params: { industry },
          }
        },
      },
    }),

    defineField({
      name: 'adoptionStage',
      title: 'AI adoption stage',
      type: 'string',
      options: {
        list: [
          { title: 'Awareness', value: 'awareness' },
          { title: 'Education', value: 'education' },
          { title: 'Interact', value: 'interact' },
          { title: 'Delegate', value: 'delegate' },
          { title: 'Assign', value: 'assign' },
        ],
      },
    }),

    defineField({
      name: 'contentType',
      title: 'Content type',
      type: 'string',
      options: {
        list: [
          { title: 'Insight', value: 'insight' },
          { title: 'Guide', value: 'guide' },
          { title: 'Use case', value: 'use-case' },
          { title: 'Case study', value: 'case-study' },
          { title: 'Expert opinion', value: 'opinion' },
        ],
      },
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
