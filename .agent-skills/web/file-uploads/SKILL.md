---
name: file-uploads
description: Design safe, reliable file upload, storage, download, and deletion flows. Use whenever an application accepts documents, images, exports, or user-provided files.
---

# File Upload Standards

Treat filenames, MIME types, extensions, and file contents as untrusted.

## Rules
- Enforce size, type, count, and name limits on both client and server.
- Inspect content where the threat model requires it; do not trust extensions alone.
- Store uploads outside executable public paths with generated storage keys.
- Use authorization checks and expiring download links.
- Scan or quarantine risky files, and clean up orphaned or abandoned uploads.
- Show progress, cancellation, retry, and clear validation errors without exposing internals.