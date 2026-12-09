<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- The IDP page is served only at `/intelligent-document-processing` and built from `src/components/idp-poc-v2` plus shared primitives in `src/components/idp-poc`, with leaf-route stylesheets scoped to `.idp-page`; this isolates campaign design from the PDF release page. Developer handoff lives in `docs/intelligent-document-processing.md`.
- The IDP request form is client-only and validates through its shared Zod schema; no transport runs until a lead-system integration is explicitly approved.
- The IDP overview uses an on-demand Radix modal and leaf-route scoped styles, including a scoped portal wrapper; this preserves focus/scroll behavior and isolates the release page from video styling.
- Load the IDP scoped typography stylesheet after its layout styles, and derive FAQ structured data from the visible FAQ rows; this keeps reference typography isolated and prevents schema/copy drift.
- Source IDP hero phase durations from the browser-safe animation timing module for both the phase clock and scene wrappers; keep action animations independent so completed-state holds do not slow the actions.
