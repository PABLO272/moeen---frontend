# Moeen Frontend

This repository contains the complete frontend for the Moeen platform (volunteer + opportunity provider flows), built as static HTML/CSS/JS pages.

## Main Pages
- `index.html` - volunteer auth
- `home.html` - volunteer home
- `opportunities.html` - opportunities list and details
- `application.html` - apply flow
- `profile.html` - volunteer profile (save/view/edit + photo)
- `provider-auth.html` - provider auth
- `provider-home.html` - provider home
- `provider-post.html` - post opportunities
- `provider-applications.html` - manage applications
- `provider-profile.html` - organization profile (save/view/edit + logo)
- `auth.js` - shared auth guard and logout handling

## Current Storage (frontend mock)
Data is currently stored in `localStorage` keys (documented in `FRONTEND_HANDOFF.md`) and is ready to be replaced by backend APIs.

## Backend Handoff
See `FRONTEND_HANDOFF.md` for integration points and suggested endpoints.
