# Open Graph Integration

Embed OpenTentacle Labels in Open Graph metadata so social platforms and link previewers can surface AI provenance.

## Usage

```html
<head>
  <!-- Standard OG tags -->
  <meta property="og:title" content="My Article" />
  <meta property="og:type"  content="article" />
  <meta property="og:url"   content="https://example.com/my-article" />

  <!-- OpenTentacle Labels -->
  <meta property="otl:label"   content="OTL:C-txt OTL:G-img" />
  <meta property="otl:version" content="1" />
</head>
```

## Notes

- `property="otl:*"` follows the same OG namespace convention.
- These tags are ignored by platforms that don't support OTL — there is no downside to including them.
- A reference scraper implementation is provided in `examples/scraper/`.
