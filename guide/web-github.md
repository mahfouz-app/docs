---
layout: guide
title: "GitHub vaults on the web"
since: "0.9.0"
description: "Sign in with GitHub in the browser and open a repository as a vault."
permalink: /guide/web-github/
---

## Signing in with GitHub

GitHub vaults need a GitHub sign-in. (The desktop app signs in differently:
see [Signing in to GitHub](/guide/github/).) Click the account button at
the bottom of the left rail, then **Sign in with GitHub**: Mahfouz sends you
to GitHub and back. Mahfouz's server keeps the authorization for this browser
for up to 30 days, then you sign in again (the notification bell says when it
has expired). It keeps only the authorization, your GitHub account's id and
profile, and timestamps: never your notes.

Signing in lets Mahfouz act as you on GitHub; it doesn't give it your
repositories. That is a second step, installing the Mahfouz app on GitHub:
choose **Only select repositories** and pick the ones you keep vaults in.
The account menu then offers **Manage repository access** to change the
selection later.

**Sign out…**, in the account menu, ends this browser's session and removes
your vaults from it {% include since.html v="0.35.0" %}: see [Signing
out](#signing-out). To end every browser session and revoke Mahfouz's GitHub authorization, use
**Sign out everywhere** in [Settings → Account](/guide/account/#sign-out-everywhere)
{% include since.html v="0.23.0" %}; it signs the desktop app out too and
disconnects [external agents](/guide/external-agents/) connected through the
web.

{% include since.html v="0.33.0" %} You can also sign in with Google or
Microsoft (see [Signing in](/guide/account/#signing-in)). That's enough to
open the vaults an [organization](/guide/organizations/) gives you, but not
your own GitHub repositories.

## Opening a GitHub repository

In [Choose a vault](/guide/vaults/#choosing-a-vault), on first run or from
**Add vault…** in Settings → Vaults, click **GitHub repository** under
**Open existing** {% include since.html v="0.13.0" %}. To start a new vault
on GitHub instead, see [New vault on GitHub](/guide/vaults/#new-vault-on-github).

1. Sign in with GitHub and install the Mahfouz app on your repositories, as
   above. If the repository belongs to an organization and an owner has to
   approve the installation first, Mahfouz says so; click **Check again**
   once they have.
2. Pick the repository. Type in the filter to narrow the list, and fold an
   account's repositories away with the arrow beside its name. Don't see it?
   **Manage repository access** adds it. Repositories already open in this
   browser are listed first, under **Open in Mahfouz**: picking one offers
   **Switch to it** instead of a second copy. A repository encrypted with
   git-crypt is dimmed and can't be picked: the web can't decrypt it (see
   [Encrypted vaults](/guide/encryption/)).
   {% include since.html v="0.33.0" %} The vaults an
   [organization](/guide/organizations/) gives you are listed under **Your
   organization's vaults**, and open without a GitHub sign-in (see
   [Editing without GitHub](/guide/organizations/#editing-without-github)).
3. The size beside each repository is GitHub's estimate. Above 250 MB,
   Mahfouz warns that the clone may take a long time and fill that much of
   the browser's storage. Click **Clone** and keep the tab open until it
   ends: a clone can't be stopped part way, and a failed one says why and
   leaves nothing behind. To keep working meanwhile, close the dialog with
   **×**; a notification says when the clone is done, with **Open vault**.
   {% include since.html v="0.13.0" %}

Mahfouz downloads the repository's whole history.

If the repository is **public**, Mahfouz asks before it clones. Once the
vault syncs, everything you add to it is readable by anyone on the internet:
every note, plus `.config/fields.md` (your fields), `.config/bookmarks.md`
if the vault has one (the notes bookmarked before pins), `.config/navigation.md` (your rail's
pins, with their titles) {% include since.html v="0.17.0" %} and the People database (the people you've
added, with their contact details). Deleting them later doesn't help, since
the git history keeps them. Click **Open as vault** to go ahead, or
**Cancel** to go back with nothing cloned. The **Edit** link on a published
page asks the same question. {% include since.html v="0.13.0" %}

### Where a GitHub vault lives

The vault is kept in this browser, not in a folder you can see. The
repository on GitHub is the copy that outlives the browser: clearing the
site's data, or a browser that resets its storage, deletes the vault here
(Mahfouz says **Mahfouz lost "&lt;vault&gt;"**), and you clone it again.
Anything not yet pushed is gone with it, so let it sync before you clear data.

### Syncing

A GitHub vault syncs on its own: it pushes shortly after a commit, and pulls
and then pushes anything still waiting regularly, when you return to the tab
and when you come back online. If GitHub and the vault each have commits the
other lacks, Mahfouz combines them as the desktop app does, including a note
changed on both sides when the changes don't overlap. If the same part of a
note changed on both sides, sync stops, and you choose what to keep in the
Merge tab (see [When sync fails](/guide/when-sync-fails/#this-note-changed-here-and-on-github)).
The browser can't wait while a tab closes, so commits not yet pushed go out
the next time you open the vault. A single commit larger than 100 MB has to
be pushed from the desktop app.

- **Unfinished updates**: if the tab closes in the middle of a pull or
  reset, Mahfouz finishes it on the next load. If you've edited a file it
  would overwrite, it stops and names the files, with two ways out:
  **Discard my changes and finish**, or **Reset to GitHub**, which makes the
  vault match GitHub. Both ask first and lose the changes they name. Commits
  wait until it's settled.
- **Lost access**: if the Mahfouz app no longer reaches the repository (you
  removed it from the selection, or the repository is gone or renamed),
  Mahfouz says **Mahfouz lost access to &lt;repository&gt;**. **Manage
  repository access** opens GitHub's page for the app.
- **GitHub sign-in expired**: if GitHub stops accepting your sign-in, for
  example because you revoked Mahfouz there, every vault's sync pauses with
  one notice, **Sync paused: GitHub sign-in expired**. **Sign in again**
  resumes them; your changes stay in the vault meanwhile. When your whole
  session ends, Mahfouz hides the vaults instead: see [When your session
  ends](#when-your-session-ends) {% include since.html v="0.35.0" %}.

### Removing a GitHub vault

Removing a browser-stored vault (Settings → Vaults → Remove, or Close vault)
deletes it from this browser, unlike a folder vault, whose folder is left
alone. The question tells you how many commits GitHub doesn't have yet,
whether some changes aren't committed yet, and how many files `.gitignore`
keeps out of GitHub {% include since.html v="0.35.0" %}: those are lost. What's on GitHub
stays, and you can open it again from there. Sync first to keep your work.
Notes you moved out of a browser-stored vault are restored from that
vault's Trash, so once it's removed, the vault they came from can't bring
them back.

## Signing out {% include since.html v="0.35.0" %} {#signing-out}

Signing out on the web removes your vaults from that browser, so the next
person to use it can't read your notes. On a shared computer, always sign
out when you're done.

1. Click **Sign out…** in the account menu. With no vault in the browser it
   reads **Sign out** and signs you out right away.
2. Mahfouz saves your notes and syncs each vault, then lists the vaults and
   says whether everything in each one is on GitHub or on Mahfouz.
3. If everything is, click **Sign out and remove**.

If something couldn't be synced, the dialog says what would be lost: commits
or changes that aren't on GitHub, files `.gitignore` keeps out of it, edits
waiting only in this browser, a change to a shared note that hasn't been
sent, feedback that hasn't been sent, or a vault that has no other copy.
Then:

- **Try again** syncs and checks again.
- **Cancel** keeps you signed in, so you can sort it out first.
- **Delete and sign out** signs you out and deletes what couldn't be synced
  for good.

What happens in the browser:

- **Vaults kept in the browser** are deleted from it. Sign in and open them
  again to get them back.
- **Folders on your computer** keep all their files. Mahfouz only forgets
  the folder, and you can open it again later.
- **Your open tabs, pins, recent searches, notifications and installed
  plugins** go too. A few of the browser's own settings stay, such as the
  first day of the week and spell checking.

You need to be online to sign out. If signing out fails, you stay signed in
and nothing is removed.

**Sign out everywhere** in Settings → Account does the same in the browser
you click it in. Your other browsers hide their vaults instead (see below).

If you were already signed out in a browser before Mahfouz 0.35.0, it still
shows its vaults. To remove them, sign in there and sign out again.

Vaults you opened before 0.35.0 while signed in with Google or Microsoft
aren't tied to your account, unless you belong to an
[organization](/guide/organizations/), so they aren't hidden when your
session ends. Signing out removes them like the rest.

### When your session ends {#when-your-session-ends}

A session lasts up to 30 days, and ends sooner if you use **Sign out
everywhere** in another browser. When it ends by itself, Mahfouz hides the
vaults in that browser and shows **Sign in to open your vaults**. Nothing is
deleted, and changes that weren't synced are still there. Click **Sign in**
and use the same account to open the vaults again.

If you have Mahfouz open at that moment, it saves your notes and hides
everything at once. Text that can't be saved, such as a change to a shared
note that hadn't been sent yet, is lost.

- **Hiding isn't encryption.** It's a screen in front of the vaults. The
  notes are still stored in the browser, where someone with the know-how can
  read them. On a shared computer, sign out instead.
- **Offline**, Mahfouz keeps working until the 30 days are up. After that,
  you need to be online to sign in before your vaults open.
- **Remove vaults…** deletes the hidden vaults from the browser without
  signing in. Changes that were never synced are deleted for good, and
  Mahfouz can't show which ones until you sign in. Folders on your computer
  keep their files.

### Signing in with a different account {#signing-in-with-a-different-account}

If you sign in with a different account in the same browser, the first
account's vaults stay hidden there, with their unsynced changes, and open
when that account signs in again. Its open tabs, pins, agent chats and
installed plugins in that browser don't come back.

Meanwhile a notice says **Another account's vaults are hidden**. Click
**Remove vaults…** on it (**Remove vault…** for just one) to delete them from
the browser. Signing out leaves
them there: it removes your own vaults, and any opened while nobody was
signed in.

### After deleting your account {#after-deleting-your-account}

[Deleting your account](/guide/account/#delete-your-account) removes the
vaults from the browser you do it in, as signing out does. Another browser
where you were signed in hides its vaults. The deleted account can't sign in
again, so those can only be removed, with **Remove vaults…**. What you synced
to GitHub is still there, and folders keep their files.
