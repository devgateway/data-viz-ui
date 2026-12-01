---
"@devgateway/dvz-ui-react": patch
---

Fix post-based blocks (Inline List, Posts Carousel, Featured Tabs, Parallax, Timeline) not loading the selected posts in the block-editor preview. The `categories` attribute arrives as a JSON array string (`"[5,7]"`) and is now normalized to the comma-separated format the REST API expects, via a shared `normalizeCategories` helper also used by Tabbed Posts.
