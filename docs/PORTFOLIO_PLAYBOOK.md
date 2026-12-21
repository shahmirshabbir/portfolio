# Shahmir Shabir · Portfolio playbook

[Live portfolio](https://shahmirshabbir.vercel.app/) · [Source](https://github.com/shahmirshabbir/portfolio) · [Professional profile](https://www.linkedin.com/in/shahmir-shabir-84337a251)

Use this document when starting a portfolio session. Check the current code and open pull requests before acting. Update the release log, outstanding checks and next priority with each meaningful change. Keep this file public-safe. Never include visitor records, credentials, private client details or unpublished employer material.

## Purpose and audience

Present Shahmir as an Applied AI & Software Engineer. A prospective client should find a relevant business problem, see how a solution works and start a conversation. A hiring manager should be able to check technical decisions, code and the résumé. A collaborator should find reproducible work and limitations.

## Release history

| Date (Pakistan) | Change | Evidence |
| --- | --- | --- |
| 2026-12-21 | Reviewed the original dark portfolio. The five project routes were useful, the search demo was hard to find, and two case studies were placeholders. | [Baseline 16cd08f](https://github.com/shahmirshabbir/portfolio/tree/16cd08faee30dee49a98e879719f39e10e29500c) |
| 2026-12-21 | Added projects, sample scenarios, inquiry links and search validation. Redesigned the homepage, project details, navigation and search UI. | [PR 1](https://github.com/shahmirshabbir/portfolio/pull/1) · [Preview revision](https://github.com/shahmirshabbir/portfolio/commit/9baa511e36bf672858b9e9a30af822d3fd73b7b6) |
| 2026-12-21 | Merged to main. Vercel reported success. The original production URL displayed the updated introduction, replay controls, seven projects, services and contact links. | [Merge 2efad37](https://github.com/shahmirshabbir/portfolio/commit/2efad37b67dbbebee62455236708c9b25545b5bf) |

## Implementation map

| Location | Responsibility |
| --- | --- |
| [Profile and project data](../data/data.json) | Name, links, résumé URL, skills, project slugs, status, descriptions and examples |
| [Homepage](../app/page.jsx) | Introduction, sample snooker replay, work, services, skills and contact |
| [Global CSS](../app/globals.css) and [layout](../app/layout.jsx) | Responsive layout, typography and metadata |
| [Navigation](../components/TopNav.jsx) | Shared desktop and mobile links |
| [Project template](../app/projects/%5Bslug%5D/page.jsx) | Static project pages, metadata, project contact and adjacent projects |
| [Search UI](../app/search/page.jsx) | Photo upload and sample text search |
| [Image route](../app/api/image-search/route.js) | Server-side Gradio call to Hugging Face with basic file and result-count checks |
| [Text route](../app/api/semantic-search/route.js) | Keyword matching against eight sample products. The route name is historical. |

Keep the Next.js, React and Tailwind foundation. Use Manrope for primary text, monospace for technical labels, warm paper #FAF9F5, ink #131A25, blue #214ED4 and dark demo panels #101926. The detection brackets belong around tracked objects. Keep examples ahead of the skills list.

## Project evidence and next improvements

| Project | Current presentation | Next evidence to collect |
| --- | --- | --- |
| Yavar | Restaurant POS agent MVP | Sanitized order change and failure example |
| IntelliCue | Illustrated three-step replay with sample data | Approved footage or dashboard screenshot |
| Fall detection | Research prototype | Subject-separated evaluation, missed detections and camera-angle limitations |
| Semantic and image search | Image integration and keyword sample | Test external provider with a safe image. Restore semantic retrieval only after validating its output. |
| IntelliWear recommendations | Model exploration | Example ranking and explanation of both approaches |
| OnyxChat | Illustrative preview | Confirm what works and add an approved inbox screenshot |
| Restaurant voice agent | Voice prototype in development | Confirm relationship to Yavar before combining or claiming production use |

Every project needs an accurate status, stable slug, summary, personal contribution and an honest explanation of limitations. Label synthetic inputs and outputs. Never invent performance metrics, testimonials or clients. Keep historical links working when changing a title. Review hard-coded service links when changing slugs.

## Weekly maintenance and release process

1. Check repository instructions, current branch, working tree and remote changes. Reconcile any local changes before merging. Preserve unrelated work.
2. Choose one visitor problem to improve. Record the intended outcome and paths affected. Use a feature branch for a preview.
3. For a clean npm checkout use `npm ci`, then `npm run dev`. Run `npm run build` before release. Check package scripts for any additional tests.
4. Check 360, 768 and 1440 px widths, keyboard focus, readable contrast and horizontal overflow. Test all replay controls, each project deep link, navigation, résumé, GitHub, LinkedIn and email destinations.
5. Search for navy jacket, linen and an unmatched term. Exercise empty inputs, invalid counts and invalid files. Use only non-sensitive photos for live inference. Check the error state when the external model is unavailable.
6. Review the Vercel branch preview. Merge the agreed change to main. Verify the deployment status for that exact commit and open the original production URL. A preview URL is branch-specific.
7. Record results here. If a release breaks production, identify the last verified deployment, restore it through Vercel if necessary and revert the offending change in Git without discarding unrelated work.

**Verification boundary at launch.** Six sample text API checks and four invalid-image checks passed in an ad hoc run. Production homepage content was checked. A full responsive visual review, résumé freshness, assistive technology testing and live model quality remain open. Contact uses email links, so a click does not confirm that a message was sent.

## Next professional channel — LinkedIn

Review the headline, About section, current employment, Featured links and project descriptions against the published portfolio. Feature a demo and an engineering case study when ready. Confirm dates and project status before publishing. Use the production URL for inbound links.

## Deferred feature — visitor analytics

**Status: future work only.** No analytics installation, replay collection, alerts or external tracking is part of this update.

Questions to answer: Which sources bring visitors? Which pages and projects do they view, in what order, and for how long? Which interactions precede an inquiry?

- Start with aggregate traffic and referral reporting. Evaluate Vercel Analytics for this. Compare Microsoft Clarity or a minimal first-party session tracker for session sequences and active time. Recheck cost, consent and data handling before enabling any provider.
- Proposed events: project_viewed, demo_started, demo_completed, intellicue_interaction, service_clicked, resume_clicked, github_clicked, linkedin_clicked and contact_clicked. Keep properties limited to approved identifiers such as project slug and demo mode.
- Distinguish total elapsed time from estimated active time. Pause for hidden tabs and inactivity. Test page changes, repeated sessions and background tabs. Avoid duplicate events on client navigation.
- Use anonymous reporting by default. No identity guessing. Do not record images, free text, email addresses, private URL parameters or form values. Keep replay off until consent, masking, exclusions, retention and access controls are verified. Exclude interactive upload areas from recordings.
- Verify on a preview with test sessions before production. Confirm opted-out visits do not trigger nonessential tracking. Track clicks separately from actual inquiries.
- Later options include a private dashboard, a weekly report and alerts for aggregate trends. Public pages must never expose individual sessions.

## Entry template for subsequent changes

- Date and goal
- Branch, PR and deployed commit
- Changes and rationale
- Tests passed and checks still open
- Production verification and rollback reference
- Next priority and unresolved decisions
