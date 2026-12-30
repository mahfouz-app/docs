---
layout: guide
title: "Commits on the web"
since: "0.9.0"
description: "How the web app commits your changes, and read-only vaults."
permalink: /guide/web-commits/
---

Mahfouz commits your changes to the folder's repository as the desktop app
does: when you stop editing (you click away from the note, open another,
or leave the tab), after 5 minutes without typing {% include since.html v="0.25.0" %}, or right away with **Manual
save** (<kbd>Ctrl</kbd><kbd>S</kbd>, <kbd>⌘</kbd><kbd>S</kbd> on a Mac). The commits are ordinary git commits: the
desktop app, a terminal or any git tool sees them.

Commits use the name and email set for the vault in **Vault Settings →
Storage → Commits**, else your default from **Settings → General → Commits**
{% include since.html v="0.36.0" %}, else your GitHub account's. With none of them,
they're authored as **Mahfouz &lt;noreply@mahfouz.app&gt;**
{% include since.html v="0.36.0" %}. The browser can't read your computer's global
git settings (`~/.gitconfig`). A vault's own choice is kept in its
repository's configuration (`.git/config`), so for a folder on your computer
the desktop app uses it too. See [Who commits are by, and signing
them](/guide/git/#commit-author-and-signing); web commits can't be signed.

## Read-only vaults

Some git settings change what git stores, and the web version can't
apply them. A vault that uses one opens **read-only** on the web: you can
read and edit notes, and changes are saved to the folder, but they aren't
committed. Commit them from the desktop app. The notification names the
setting:

- a git filter, such as Git LFS or git-crypt (`filter=` in `.gitattributes`);
- line-ending conversion (`eol=crlf`, or `core.autocrlf` in the repository's
  config), or Windows line endings converted by a setting outside the folder;
- re-encoding (`working-tree-encoding`) or keyword expansion (`ident`);
- sparse checkout, or a file added with `git add -N`.
