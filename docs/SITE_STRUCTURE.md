# Site Structure

First version:

```text
src/
  pages/
    index.astro
    download.astro
    changelog.astro
    docs/
      index.astro
  content/
    docs/
      getting-started.md
      file-safety.md
      master-library.md
```

Possible later docs:

- source-folders.md
- inventory-projects.md
- inventory-files.md
- write-nvd-documents.md
- draw-nvv-vectors.md
- previewing-files.md
- troubleshooting.md

## Navigation

Primary nav:

- Home
- Docs
- Download
- Changelog
- GitHub

Keep the first version compact.

## Docs Philosophy

Internal app docs explain how Inventory was designed and built. Public website docs should explain how to use Inventory safely and confidently.

Public docs should be rewritten from the internal docs rather than copied verbatim.

Good first docs:

- Getting Started.
- File Safety.
- Master Library.

## Download Page

The first download page can be manual.

Include:

- Latest version.
- Platform download links.
- Release date.
- Short "what changed" note.
- Known issues.
- Link to GitHub release.

Add later:

- Checksums.
- Installer vs portable builds.
- Auto-update notes.
- Previous versions.

## Changelog

Use plain chronological entries.

The changelog should stay user-facing. Internal implementation details belong in development docs, not public release notes.
