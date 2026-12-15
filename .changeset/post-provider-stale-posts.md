---
"@devgateway/wp-react-lib": patch
---

Fix `PostProvider` showing stale posts. It now renders the error state or the loader ahead of previously loaded posts, ignores out-of-order responses so the posts always match the latest selection, and refetches whenever the selection changes (including a return to the initial values).
