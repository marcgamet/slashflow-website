
import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'article',
  title: 'Article',
  type: 'document',

  groups: [
    { name: 'editorial', title: 'Editorial', default: true },
    { name: 'content', title: 'Content' },
    { name: 'seo', title: 'SEO' },
    { name: 'social', title: 'Social Media' },
    { name: 'publishing', title: 'Publishing' },
  ],

  fields: [
    defineField({
      name: 'title',
      title: 'Article title',
      type: 'string',
      group: 'editorial',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      group: 'editorial',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Short summary',
      type: 'text',
      rows: 3,
      group: 'editorial',
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'editorial',
    }),
    defineField({
      name: 'industry',
      title: 'Industry',
      type: 'string',
      group: 'editorial',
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
      group: 'editorial',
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
      group: 'editorial',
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
      group: 'editorial',
      initialValue: 'insight',
      options: {
        list: [
          { title: 'Insight', value: 'insight' },
          { title: 'Guide', value: 'guide' },
          { title: 'Use case', value: 'use-case' },
          { title: 'Expert opinion', value: 'opinion' },
          { title: 'Case study', value: 'case-study' },
        ],
      },
    }),
    defineField({
      name: 'funnelStage',
      title: 'Sales funnel stage',
      type: 'string',
      group: 'editorial',
      options: {
        list: [
          { title: 'Awareness', value: 'awareness' },
          { title: 'Interest', value: 'interest' },
          { title: 'Consideration', value: 'consideration' },
          { title: 'Intent', value: 'intent' },
          { title: 'Conversion', value: 'conversion' },
        ],
      },
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Article content',
      type: 'array',
      group: 'content',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative text',
              type: 'string',
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'relatedAgents',
      title: 'Related SlashFlow agents',
      type: 'array',
      group: 'content',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Iris - Inventory', value: 'stockout-manager' },
          { title: 'Parker - Procurement', value: 'procurement' },
          { title: 'Ian - Inbound Logistics', value: 'inbound-logistics' },
          { title: 'Owen - Outbound Logistics', value: 'outbound-logistics' },
          { title: 'Paul - Planning', value: 'planning' },
          { title: 'Maya - Master Data', value: 'master-data' },
          { title: 'Chloe - Customer', value: 'customer' },
          { title: 'Rose - Returns', value: 'returns' },
        ],
      },
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
      group: 'seo',
      description: 'Aim for approximately 50-60 characters.',
      validation: Rule => Rule.max(60).warning(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: Rule => Rule.max(160).warning(),
    }),
    defineField({
      name: 'keywords',
      title: 'Target search keywords',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'seo',
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'linkedinCompany',
      title: 'LinkedIn - SlashFlow company post',
      type: 'text',
      rows: 8,
      group: 'social',
    }),
    defineField({
      name: 'linkedinPersonal',
      title: 'LinkedIn - Personal post',
      type: 'text',
      rows: 8,
      group: 'social',
    }),
    defineField({
      name: 'socialImage',
      title: 'Social media image',
      type: 'image',
      group: 'social',
    }),
    defineField({
      name: 'editorialStatus',
      title: 'Editorial status',
      type: 'string',
      group: 'publishing',
      initialValue: 'draft',
      options: {
        list: [
          { title: 'Draft', value: 'draft' },
          { title: 'In review', value: 'review' },
          { title: 'Approved', value: 'approved' },
        ],
      },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication date',
      type: 'datetime',
      group: 'publishing',
    }),
    defineField({
      name: 'featured',
      title: 'Featured article',
      type: 'boolean',
      initialValue: false,
      group: 'publishing',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'author.name',
      media: 'coverImage',
    },
  },
})
