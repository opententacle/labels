# Schema.org Integration

Embed OpenTentacle Labels in structured data using JSON-LD.

## Article example

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "My Article Title",
  "author": { "@type": "Person", "name": "Jane Smith" },
  "datePublished": "2026-04-19",
  "otl:label": "OTL:C-txt OTL:G-img",
  "otl:version": "1",
  "otl:note": "Article drafted with Claude, hero image from Midjourney"
}
</script>
```

## ImageObject example

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ImageObject",
  "contentUrl": "https://example.com/hero.jpg",
  "otl:label": "OTL:G-img",
  "otl:version": "1"
}
</script>
```

## Full JSON-LD context

For strict JSON-LD validation, include the OTL context:

```json
{
  "@context": [
    "https://schema.org",
    "https://labels.opententacle.com/context/v1.jsonld"
  ]
}
```

The `v1.jsonld` context file maps `otl:*` terms to their canonical IRIs.
