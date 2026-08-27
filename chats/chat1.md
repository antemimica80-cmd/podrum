# Croatian wine tasting app

_Started 2026-08-13 14:47 UTC_

---

## User

Design a mobile app for wine tastings in Croatia. App where guests can easily browes and book different wine tastings in Croatia

## Assistant



## User

Answered — audience: International tourists visiting Croatia; screens: Home / discover, Search + filters, Map view by region, Tasting detail, Winery profile, Date & time + guest count booking, Checkout / payment, Confirmation + ticket, My bookings, Host/winery side; hook: Nearby & today — availability closest to me right now; differentiator: Easy to book, all info with prices, wines served, expericence explained in details. All wineries on the same place.; scope: One polished flow, deep; copy_tone: Warm & local; lang_money: English UI, prices in EUR, Include transport/driver info (nobody can…

## Assistant

_[tool: ask_user]_

_[tool: list_files]_

_[tool: read_file]_

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

_[tool: grep]_

_[tool: tool_search_tool_bm25]_

_[tool: dc_write]_

_[tool: dc_write]_

_[tool: ready_for_verification]_

Built **Podrum** — one deep guest flow plus the winery's side, on the Classical system.

Guest phone (all tappable): nearby & open today → map or search with filters → tasting detail (full pour list, food, transport, seats left) → winery profile → date/time/guests + transfer → checkout → ticket → my tastings. Second phone is the winery view: today's schedule, an over-capacity request, seat load.

Photos are drop slots — drag images onto any plate and they stick. Open questions I left in the brief column: request-to-book for tiny cellars, groups over 8, and multi-cellar day routes.

## User

Found issues — fixing…

## Assistant

_[tool: dc_js_str_replace]_

_[tool: ready_for_verification]_

Tab bar now shows on the Map screen with the Map tab highlighted; the card already sat above it.

