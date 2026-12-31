###### 5.0.8
- Fixed #228: script URLs now always carry the installed component version, so browsers and CDNs load new scripts after an update.
- Fixed #229: component layouts can be overridden in `templates/<template>/html/layouts/com_jcomments/`. Files already present in that folder were ignored before and will now be used. Review them before updating, especially `comment-form.php` copied before 5.0.5 (see FOR_DEVELOPERS.md).
- Merged #230 (thanks to @lichtmetzger): avatar plugin 4.2.9 links Kunena 7.x avatars to the profile of the comment author instead of your own profile.
- Merged #231 (thanks to @lichtmetzger): fixed Smart Search indexing of comments on Joomla 6, author names and comment links. See #199.
- Smart Search, in addition to #231: article links are built from the current article data, links open the page which contains the comment, BBCode is removed from results and text inside `[hide]` is not indexed. Clear and rebuild the Smart Search index after updating.

###### 5.0.7
- Fixed unsafe URL schemes in BBCode comment links.
- Restricted guest comment editing and deletion to the session that posted the comment, subject to Joomla permissions.
- Required a Joomla CSRF token for AJAX requests that change comment state.
- Added a private security reporting contact.

###### 4.0.34
- \+ Added finder plugin
- \+ Added Cloudflare Turnstile CAPTCHA
- \# fixed #192
- \# fixed #191
- \# fixed #190
- \+ Added support for Membership Pro for Avatar plugin.

###### 4.0.33
- \# fixed bug with filter state for language field in admin.
- \# fixed bug with empty ID when save edited comment in backend.
- \# fixed #176
- \# fixed #181
- \# fixed #181

###### 4.0.32
- \# fixed bug #175
- \# fixed #173

###### 4.0.31
- \+ Update for https://github.com/exstreme/Jcomments-4/pull/97
- \+ Added B/C for old components which uses JComments::showComments() method for main JComments::show() method.
- \# fixed #171 See README.md for more information.
- \# fixed bug #168
- \# fixed bug #165
- \# fixed bug #161
- \# other small changes
- \! Due to some changes in the table of smiles and the smiles themselves, it is recommended to make a backup of the table and your smiles.

###### 4.0.30
- \# fixed bug #156 again
- \# fixed bug #157

###### 4.0.29
- \# fixed bug #155
- \# fixed bug #156

###### 4.0.28
- \# fixed bug #140

###### 4.0.27
- \# fixed bug #123
- \# fixed bug #119
- \# fixed bug #124
- \# fixed kcaptha compatibility with php 8.1

###### 4.0.26
- \# fixed bug #117
- \# fixed bug #112 again, introduced in #120
- \# fixed bug with subscription list in backend.
- $ Updated French localizations.
- $ Updated English localizations.

###### 4.0.25
- \# fixed bug #112
- ^ Headers changed to div's with header class in some layouts.

###### 4.0.24
- \+ Added Invisible Recaptcha v2 support

###### 4.0.23
- \# fixed bugs
- \+ Added stopforumspam checkings

###### 4.0.22
- \+ French language

###### 4.0.21
- \+ hCaptcha support

###### 4.0.20
- \# fixed bug with showing policy rules

###### 4.0.19
- \# Updated languages for backend module.
- \+ New backend module version.

###### 4.0.16
- \# fixed avatar
- \# fixed languages consts for checkbox Accept terms of use
- \# fixed mysql bug with installation
- \+ added german language

###### 4.0.15
- \# fixed mysql updates
- \- removed support for gravatar plugin

###### 4.0.3
- \# All tables now in utf8mb4
- \+ Add option to comment edit to mark comment as deleted
- \- Remove deprecated php functions
- \- Cleanup/fix css for backend

###### 4.0.2
- \# see commits in Github
- ! Adapt assets to use with WebAssets manager

###### 4.0.1
- ! First beta release
- \# Adapted templates
- \# Adapted plugins
- \# Adapted classes
- \+ Support Mysql 8 & PHP 8
- ^ Move smiles to media folder
- ! Router class is renamed because it's not working in J4

###### 4.0
- ! New life

### Legend
- \* - Security Fix
- \# - Bug Fix
- \$ - Language fix or change
- \+ - Addition
- \^ - Change
- \- - Removed
- ! - Note
