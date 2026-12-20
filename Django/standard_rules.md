# some standard rules

1. If an app is standalone, include it once in root urls.py: Put path('app1/', include('app1.urls')) in the main urls.py rather than hiding it inside another app.

2. If you mount the same urls.py twice, you create duplicate URLs: Having both '' and 'base/' point to base.urls works, but only do it intentionally (like a temporary alias), not by accident.

3. If app2 is a true sub-section of app1, nest include(): Put path('reports/', include('analytics.urls')) inside a parent urls.py only when the sub-app belongs under that section.

4. If app2 is an independent feature, keep it flat: Mount it at the root level so URLs stay shorter and apps do not depend on each other's prefixes.

5. If you want a shared URL group (like /portal/...), put the full prefix in root urls.py: Use path('portal/billing/', include('billing.urls')) and keep billing/urls.py relative so billing stays reusable.

6. If a route is inside an app's urls.py, write paths relative to that app: Do not repeat blog/ inside blog/urls.py if blog/ is already in root urls.py, or you get /blog/blog/....

7. If you have dynamic converters (like <slug:slug>/ or <int:pk>/), put fixed paths above them: Place create/ or settings/ before <slug:slug>/ so fixed words are not matched as slugs or IDs.

8. If your project has multiple apps, set app_name: Adding app_name = 'blog' lets you write blog:detail instead of risking a name clash with shop:detail.

9. If two routes share the same name without namespaces, the later one wins: Django's URL lookup overwrites earlier names silently, which can send links or reverse() to the wrong view.

10. If you are moving a URL to a new path, do a URL migration carefully: Keep the old path or redirect it temporarily so bookmarks, search links, and users do not hit 404 errors right away.

11. If you need to trace where a URL comes from, check the prefix and namespace: The root prefix (blog/) and app_name (blog:detail) point directly to the owning app.

12. If you have an empty path '', put catch-all or root includes after specific prefixes: Specific paths like admin/ and app1/ should match first before '' catches leftover requests.

13. If you want a reusable app, avoid hardcoding parent prefixes inside its urls.py: Let the project's urls.py decide whether the app lives at /billing/, /portal/billing/, or somewhere else.

14. If a URL gets messy or hard to read, flatten it: Deeply nested include() chains make URLs longer and harder to trace; keep nesting shallow and purposeful.

15. If a pattern is only for a quick demo or experiment, clean it up afterward: Extra mounts and test routes are fine while learning, but keeping only clean, intentional routes prevents confusion later.

16. Test with DEBUG = False and real URLs before shipping: Debug pages hide missing templates, static file issues, and ALLOWED_HOSTS errors that show up in production.

17. Avoid naming templates or URLs after built-in Django auth names casually: If you use django.contrib.auth, pick distinct route/template names (like site_login or account_logout) so you don't accidentally shadow built-in behavior.

18. Keep URLs clean and lowercase with hyphens: Prefer /blog/my-first-post/ over camelCase, spaces, or underscores in public URLs.

19. Match dynamic parameter names between path() and the view: If the URL has <int:post_id>/, your view signature should accept post_id (not a mismatched variable name).

20. Use path() with typed converters(UNLESS we need regex)Put more specific patterns above broader/dynamic ones.

21. By default, Django looks for templates by combining every app's templates/ folder into one shared namespace.

If store has store/templates/list.html and reviews also has reviews/templates/list.html, Django renders whichever file it finds first—which can accidentally be store's list.html instead of reviews's list.html!


# Questions to ask -

**What happens if I add one more item or feature later?**
If adding a second page, category, or app forces you to copy-paste code or edit several files at once, pick a structure that handles additions naturally.

**Does this piece know too much about where it is used?**
Keep a piece of code (like an app's urls.py or a helper function) focused on its own job rather than hardcoding outer context (like a parent URL prefix) that might change later.

**Will two things collide or overwrite each other as the project grows?**
Check for shared names, duplicate routes, or overlapping conditions where one piece can silently hide or override another.

**If I leave this and come back in two weeks, will I understand it fast?**
Prefer clear, obvious paths over clever shortcuts or big if/else chains that take mental gymnastics to trace.

**Am I over-building for a tiny problem right now?**
You don't need heavy structure for a tiny one-off task—pick the simplest approach that stays clean without creating dead code or extra layers you won't use.

**If something breaks, how quickly can I find the exact file and line?**
Good organization puts things where you expect them to be, so debugging feels like walking straight to the source instead of hunting through five places.

**Can I test or change this part without breaking unrelated things?**
Good boundaries mean fixing a bug or tweaking a view in one feature does not accidentally break another part of the app.

**Is there a single source of truth for this rule or value?**
Avoid repeating the same URL prefix, list of allowed values, or logic in three places where updating two of them leaves the third out of sync.

**What happens with unexpected or empty input?**
Think through edge cases early—like an unknown category name, a missing item, or a blank value—so the code fails safely instead of crashing with a confusing error.