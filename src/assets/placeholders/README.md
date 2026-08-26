# Placeholder media

Place externally generated development images in this directory and register
their source in the consuming module's media configuration. Keep presentation
components responsible for framing and layout, not source selection.

For the next visual iteration, use `about/` for the Home About image and
`projects/<project-id>/` for project images. Import each file in
`src/modules/home/homeMedia.ts`, assign it to `aboutMedia` or `projectMedia`,
and keep the existing visual component unchanged.

Local sources use the `local` `MediaSource` variant. A future Cloudflare Images
URL uses the `remote` variant without changing the consuming component.
