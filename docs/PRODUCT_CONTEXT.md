# Inventory Product Context

This website is for Inventory, a local-first desktop creative workspace.

## Core Position

Inventory helps people organise, preview, understand, and lightly edit the creative files they already own.

The product is not a cloud drive, marketplace, file explorer clone, or destructive cleanup tool. Its strength is giving many kinds of local files one calm workspace while keeping ownership and physical file changes clear.

## Short Promise Options

- Your files, organised locally.
- A local-first workspace for the files you own.
- A master library for everything you collect, create, and keep.
- Organise, preview, and work with creative files without handing them to a cloud service.

## Trust Model

Inventory's most important product promise is file safety.

- Source files stay external and user-owned.
- Inventory indexes source folders in place.
- The Master Library is virtual and does not move files around on disk.
- Inventory-owned files, such as `.nvd` Write documents and `.nvv` Draw vectors, live inside the Inventory project.
- Original source files must never be silently moved, renamed, copied, modified, or deleted.
- Risky file operations should be explicit, previewed, confirmed, and logged.

The website should make this clear early.

## Current App Shape

Inventory is a real Tauri desktop app built with React, TypeScript, Tailwind CSS, Rust, and Tauri v2.

The app currently includes:

- Inventory project lifecycle through an `Invent.nvi` manifest.
- Multiple source folders.
- Virtual Master Library organisation.
- Parent-aware library node suggestions.
- Automatic and user-controlled tags.
- Workspace search, sorting, view modes, and thumbnails.
- Inspector metadata, notes, statistics, and type-specific controls.
- Preview readers for raster images, SVG, WAV audio, PDF, Markdown, and 3D models.
- Themes.
- Write, a native `.nvd` document editor.
- Draw, a native `.nvv` vector editor.

## Native Formats

Inventory has app-owned native files:

- Write: `.nvd` rich documents.
- Draw: `.nvv` vectors.

These are different from source assets. Source assets remain user-owned external files. Native files are created and managed by the Inventory project.

## Audience

Primary audience:

- Creative generalists with many file types.
- Solo game developers.
- 3D artists.
- UI and asset collectors.
- Modders.
- Writers and document-heavy creators.
- People who know they have the right file but cannot find it quickly.

## Tone

Inventory should feel:

- Local-first.
- Trustworthy.
- Calm.
- Technical but not cold.
- Creative-workstation serious.
- Honest about being early.

Avoid implying Inventory is already a mature commercial ecosystem. The public language should be confident but transparent.
