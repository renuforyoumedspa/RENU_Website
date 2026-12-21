# RENU medical content review workflow

The website only displays “Reviewed for accuracy by Dr. Valerie Barrett, MD” when a content record contains both:

- `medicalReview.status: "reviewed"`
- a valid, non-future `medicalReview.reviewedAt` date

Missing, pending, invalid and future-dated records render no review label and no `reviewedBy` or `lastReviewed` structured data.

## Editorial process

1. An editor prepares or updates the treatment page or article.
2. Dr. Barrett reviews the medical content for accuracy and completeness.
3. After that review is actually complete, set the status to **Reviewed** and record the review date.
4. Publish the Sanity document. The visible review panel and matching MedicalWebPage structured data then appear together.
5. Any material medical rewrite should return the status to **Pending review** until Dr. Barrett reviews it again.

Never pre-date a review, reuse a date from another page, or mark a page reviewed only because the wording came from an older RENU page.

## Sanity Studio source field

The active schema is owned by the deployed `renu-studio` source. Add this field to both the `treatment` and `blogPost` document types in that Studio source, then deploy the Studio normally. Do not replace or take over the deployed schema from a second source.

```ts
defineField({
  name: 'medicalReview',
  title: 'Medical review',
  type: 'object',
  description: 'Only mark Reviewed after Dr. Barrett has reviewed this exact page.',
  fields: [
    defineField({
      name: 'status',
      type: 'string',
      initialValue: 'pending',
      options: {
        layout: 'radio',
        list: [
          {title: 'Pending review', value: 'pending'},
          {title: 'Reviewed by Dr. Barrett', value: 'reviewed'},
        ],
      },
    }),
    defineField({
      name: 'reviewedAt',
      title: 'Review date',
      type: 'date',
      hidden: ({parent}) => parent?.status !== 'reviewed',
      validation: (rule, context) =>
        context?.hidden
          ? rule.skip()
          : rule.required().max(new Date().toISOString().slice(0, 10)),
    }),
  ],
  validation: (rule) =>
    rule.custom((value) =>
      value?.status !== 'reviewed' || value?.reviewedAt
        ? true
        : 'A real review date is required before this page can be marked reviewed.',
    ),
})
```

The frontend already queries this object. No content migration is required; existing documents remain unreviewed until an editor records an actual review.

