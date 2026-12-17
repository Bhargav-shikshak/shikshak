# Guwahati SEO rollout

## Search intent
- / — brand and overview of home tutoring.
- /tutors/guwahati — parents and students searching for home tuition or tutors.
- /tuition-jobs/guwahati — independent teacher registration and tuition work.
- Subject and class guides support distinct learning needs. The pricing guide explains how quotes work rather than inventing local market averages.

## Parent-first keyword expansion
The Guwahati directory owns home tuition and home tutor discovery intent. Teacher jobs are secondary and link back to the directory without duplicating its subject and class navigation. The subject pages cover maths, science, English, physics, chemistry and biology; the class guides cover Classes 5–12. Preserve existing canonicals and URLs, link from the homepage and journal, and keep generic catalogue/locality facets noindex. New guides provide distinct learning advice; actual listing discovery still requires sign-in. Compare query-to-page alignment in Search Console after recrawl; do not interpret small samples as reliable ranking changes. Conversion analytics and consented public tutor profiles require separate configuration/review.

## Privacy
The public SEO routes contain educational copy, not demo listings or student data. Real listings remain in the existing authenticated workspace. Do not expose tutor names, locations, or profile URLs to search engines without an explicitly consented, reviewed public listing feature and appropriate database access controls. Generic locality and grade facets remain noindex until there is useful, distinct local content.

## Deployment checks
Run npm ci, npm run build, npm run test:seo and existing platform/backend regressions before deploying. Inspect dist/index.html for visible homepage HTML. Check the live homepage, tutor directory, teacher opportunities, new guides, sitemap, canonical URLs and mobile layout. The existing application uses hash routes; they are not independent server URLs. Authenticated data must stay behind server authorization, not rely on robots directives.

## Search Console
After deployment, resubmit https://shikshak.co.in/sitemap.xml, inspect the homepage and updated directory/job URLs, and request indexing for important changed pages. Compare the last 28 days against the preceding period when sufficient data exists. Track branded and non-branded queries separately, query-to-page alignment, impressions, clicks, average position and conversions. The initial home tuition Guwahati position of 17 was based on only two impressions; do not treat it as a stable baseline.

## Off-site actions
Acquire relevant links through genuine local education partnerships and useful resources, not paid link schemes. External backlinks require outreach and cannot be created by code. Measure real mobile Core Web Vitals in Search Console/PageSpeed after deployment before changing unrelated map or app performance code.

## Google Analytics (public pages only)
GA4 measurement ID G-M6N87L9S57 is public configuration, not a secret. The first-party loader runs only on the production hostname and eligible public pages; the Google tag is blocked until an adult opts in. Homepage tracking starts only after the anonymous marketing view is confirmed; private hash routes reload out of the tagged document. Query strings and fragments are not intentionally passed as event locations. Disable Enhanced measurement (including history-based views, form interactions and site search), user-provided data and Google signals in the GA4 stream before production validation. No analytics is intentionally installed inside private account flows, and no registration, booking or classroom events are included. Review privacy, consent and child-directed-service requirements before launch. Verify with GA4 Realtime after an adult opts in, and confirm no requests on decline or private pages. The privacy policy remains a draft.

## Editorial resource library
Organize articles by class, subject, study methods, exam notices, local education and parent resources. Write original worked examples and actionable practice plans; avoid thin keyword variants, fabricated ranking lists and unsupported marks guarantees. Check current board notices before updating exam-date articles, use official links and date-stamp verification; only reproduce timetables after checking the applicable official schedule. For local educator/centre profiles, verify credentials, current services, consent where appropriate, and explain selection criteria or use an unranked directory. Link to appropriate existing tuition routes, keep all article HTML crawlable, and test the static/dynamic sitemap match. The first expansion includes Classes 1–12, core subjects, learning techniques, official exam resources and local education history.

## Education journal
Public directory: /blog. Posts live in shared/blog.ts; add a unique slug, category, title, description, sections, verified source links and related tutoring route. The worker renders articles without requiring JavaScript or sign-in. The dynamic sitemap includes all posts automatically; update public/sitemap.xml as a matching static fallback when adding posts. Add regression checks for new routes. Verify time-sensitive education news, statistics, exam schedules and policy changes against current primary sources before publication. Never publish student data or unconsented tutor information. Editorial dates are omitted until actual publication dates are established. No admin CMS is included in this rollout.

## December 17, 2026 visibility-to-discovery update
Refresh the four highest-impression study/exam guides, improve the existing home tuition comparison and choosing/pricing routes, and publish an HSLC 60-day guide and first-lesson parent checklist. The static sitemap now includes the five December 14 articles as well as both new articles. Public reader CTAs emit tutor_discovery_click and tutor_signup_intent only after the existing adult opt-in, without account identifiers or private data. These are intent signals, not actual registrations or verified enquiries. GA4 key-event configuration and live consented measurement verification are separate tasks. Do not enable analytics on private account or student routes.
