# Placeholder media

Place externally generated development images in this directory and register
their source in the consuming module's media configuration. Keep presentation
components responsible for framing and layout, not source selection.

Local sources use the `local` `MediaSource` variant. A future Cloudflare Images
URL uses the `remote` variant without changing the consuming component.
