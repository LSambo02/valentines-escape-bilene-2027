# Leolindo search and conversion baseline

Captured December 29, 2026. Search Console and GA4 have different reporting windows in this first snapshot. Use matching completed dates for future comparisons.

| Metric | Baseline | Source and counting rule |
| --- | --- | --- |
| Google Search impressions | 21 worldwide | Search Console Domain property `leolindo.online`, Web search, last 3 months in the December 28 export. The daily rows run December 3–26. Use the property total. |
| Non-brand Google Search clicks | 0 across disclosed queries; 1 total click had no disclosed query | Search Console Queries. The only disclosed query, `leo lindo`, had no clicks. Exclude known Leolindo brand variants. Leave clicks from hidden queries unclassified. |
| Bilene guide entrances | 1 session | GA4, December 29 partial day. Count sessions whose landing page is `/bilene-travel-guide`. |
| Engaged sessions | 2 sitewide, including 1 that started on the guide | GA4, December 29 partial day. Use the Engaged sessions metric. There were 6 sessions overall. |
| Website WhatsApp clicks | 4 reported, all from Mozambique | GA4, December 29 partial day. Count enhanced-measurement `click` events with Link domain `wa.me`. The raw count may include staff or setup tests. |
| Confirmed enquiries | Awaiting team count | WhatsApp Business. Count one genuine enquiry per trip or party on the date the first inbound enquiry arrives. Apply **New enquiry**. |
| Confirmed bookings | Awaiting team count | WhatsApp Business. Count one booking on the date it is confirmed and apply **Booked**. |

## South Africa

- Search Console's December 28 Countries export lists 2 impressions and 0 clicks. The separate South Africa-filtered view was reported as showing no impressions. Keep both observations until the same property, dates, search type, and country filter can be compared. The available export cannot tie the two impressions to any query.
- GA4 returned no South Africa rows for the production hostname in the December 29 partial-day report. The recorded WhatsApp clicks were from Mozambique. GA4 geography describes traffic; classify actual enquiries by their stated origin when available.

## Weekly update

1. Use the same completed week for all sources and note the capture date. Pull Search Console Web impressions and disclosed-query clicks for all countries and for South Africa. Exclude brand variants matching `(?i)leo[ -]*lindo`. Keep undisclosed clicks unclassified. [Search Console performance](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aleolindo.online)
2. Use GA4 property `571119047`, web stream `16593169462`, Measurement ID `G-J5Q9KHLZDB`. Filter Host name to `www.leolindo.online`. Read Sessions for the guide landing page, Engaged sessions for the site, and Event count for `click` with Link domain `wa.me`. Use Country for the South Africa view and Session default channel group for an Organic Search view of guide entrances. [GA4 reports](https://analytics.google.com/analytics/web/#/p571119047/reports/intelligenthome)
3. Keep an internal WhatsApp Business tally of the date, a case reference, and the first confirmed enquiry and booking dates. Use the website source shown in the inbound message when available. Record missing sources as unknown. Add weekly aggregate counts here without names, phone numbers, or chat text.

A click records an outbound action. Count genuine inbound messages and bookings separately. Exclude staff tests from business counts and flag known test traffic in the analytics notes. Use an em dash for unavailable data and zero only for a measured zero.

| Week ending | Scope | Search impressions | Disclosed non-brand clicks | Guide entrances | Engaged sessions | WhatsApp clicks | Confirmed enquiries | Confirmed bookings | Notes |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| YYYY-MM-DD | All countries | — | — | — | — | — | — | — | |
| YYYY-MM-DD | South Africa | — | — | — | — | — | — | — | |
