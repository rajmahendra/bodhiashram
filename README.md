# Bodhiashram — Hugo Website Template v13

Updated release (`bodhiashram-hugo-v13`) fully compatible with **Hugo v0.170.1+** with zero deprecation warnings.

## Deprecation Fixes Applied (Hugo v0.156.0 – v0.170.1+)
- `hugo.toml`: Replaced `languageCode` with `locale` and `languageName` with `label`.
- Templates: Replaced `.Site.Data` / `.Page.Site.Data` with `hugo.Data`.
- Language Switcher (`layouts/partials/header.html`): Replaced `.LanguageName` with `.Language.Label` and `.Site.Languages` with `site.Sites`.
