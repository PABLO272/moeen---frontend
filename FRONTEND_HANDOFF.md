# Moeen Frontend Handoff Notes

## Current Frontend Coverage
- Volunteer auth: `index.html` (login, signup, Google button fallback)
- Volunteer home: `home.html`
- Opportunities board: `opportunities.html` (filter, sort, details modal, apply links)
- Application form: `application.html` (submits and stores application records)
- Volunteer profile: `profile.html` (editable, persistent)
- Provider auth: `provider-auth.html` (login/signup)
- Provider home: `provider-home.html`
- Post opportunity: `provider-post.html` (publishes to opportunities feed)
- Provider applications: `provider-applications.html` (status management)
- Provider profile: `provider-profile.html` (editable, persistent)

## Local Storage Keys Used
- `moeen_current_user`
- `moeen_volunteer_accounts`
- `moeen_volunteer_profile`
- `moeen_provider_accounts`
- `moeen_provider_profile`
- `moeen_opportunities_custom`
- `moeen_applications`

## Backend Integration Points
Replace localStorage operations with API calls in these pages:
- `index.html`
  - Volunteer signup/login
  - Google token verification callback (`handleCredentialResponse`)
- `provider-auth.html`
  - Provider signup/login
- `provider-post.html`
  - Create opportunity endpoint
- `opportunities.html`
  - Fetch opportunities endpoint
- `application.html`
  - Create application endpoint
- `provider-applications.html`
  - Fetch/update application status endpoints
- `profile.html` and `provider-profile.html`
  - Profile fetch/update endpoints

## Suggested API Surface (example)
- `POST /api/auth/volunteer/login`
- `POST /api/auth/volunteer/signup`
- `POST /api/auth/provider/login`
- `POST /api/auth/provider/signup`
- `POST /api/auth/google`
- `GET /api/opportunities`
- `POST /api/opportunities`
- `POST /api/applications`
- `GET /api/provider/applications`
- `PATCH /api/provider/applications/:id`
- `GET /api/profile/volunteer`
- `PATCH /api/profile/volunteer`
- `GET /api/profile/provider`
- `PATCH /api/profile/provider`

## Manual QA Checklist
1. Signup/login as volunteer in `index.html` and land on `home.html`.
2. Open `opportunities.html`, filter/sort, open details, click apply.
3. Submit `application.html` and confirm record appears in `provider-applications.html`.
4. Login/signup as provider in `provider-auth.html`.
5. Create opportunity in `provider-post.html` and confirm it appears in `opportunities.html`.
6. Edit/save volunteer and provider profiles and verify data persists on refresh.
