---
layout: guide
title: "Vaults"
since: "0.2.0"
description: "Create, open and switch between vaults: the folders your notes live in."
permalink: /guide/vaults/
---

A **vault** is a folder on disk containing your notes, and (usually) a git
repository. Mahfouz doesn't create a vault for you on first launch: it asks
you to [choose one](#choosing-a-vault). An empty folder stays empty: Mahfouz
writes no starter note into it.

You can have multiple vaults open at once. Each appears as its own
collapsible section at the top of the Sidebar's Notes view, showing either
the connected repo's `owner/repo` name (with a cloud icon) or the local
folder name (with a computer icon) if it isn't connected to a remote yet.
The cloud shows the vault's sync state; click it to sync now (see
[The vault icon](/guide/git/#the-vault-icon)).
Click a vault section's gear/⋯ button to open **Vault Settings** for that
vault specifically (see [Git sync & remotes](/guide/git/#git-sync--remotes) and
[Git LFS](/guide/git/#git-lfs-for-large-media)), including:

- **Storage** (called **Source** before 0.19.0)
  {% include since.html v="0.19.0" %}, in groups:
  - **Sync**: the repository and its status, with **Sync now** and
    **Disconnect**. With no remote, **Back up to GitHub…** comes first,
    and a git URL with **Connect** second (see
    [Git sync & remotes](/guide/git/#git-sync--remotes)).
    **Change location…** syncs it with another repository instead
    (see [Changing where a vault syncs](/guide/git/#changing-where-a-vault-syncs)),
    and a vault kept on Mahfouz has **Move to your own repository…** (see
    [Moving a vault off Mahfouz](/guide/git/#moving-off-mahfouz)).
    {% include since.html v="0.33.0" %}
  - **Folder**: **Folder name**, with **Rename…**, and **Location**, with
    **Move…**, which opens the system's folder picker and then asks you to
    confirm. A move to another disk is refused: move the folder in
    Finder/Explorer, then open it again. **Reveal** shows the folder in
    Finder/Explorer.
  - **Media**: the **Git LFS** switch (see
    [Git LFS for large media](/guide/git/#git-lfs-for-large-media)).
  - **Index**: **Rebuild index** re-reads every note from the files in the
    vault folder. Use it if the sidebar or search ever looks out of sync
    with what's actually in the folder.
  - **Remove**: **Remove vault…** removes it from the app only; nothing on
    disk is touched.

  A vault on Mahfouz {% include since.html v="0.33.0" %} has its own rows: see
  [A vault on Mahfouz in Vault Settings](#a-vault-on-mahfouz-in-vault-settings).
- **New notes**: **File name prefix** {% include since.html v="0.19.0" %}, the text every new note's file name
  in this vault starts with (see [Notes & organization](/guide/notes/)).
  {% include since.html v="0.13.0" %}

On the web, vaults open differently: see [Mahfouz on the web](/guide/web/).

## Choosing a vault

{% include since.html v="0.13.0" %} With no vault open (on first run, or
after you remove the last one), the window shows **Choose a vault** and
nothing else, under the Mahfouz emblem and the app's version, with two
groups:

- **Start new**
  - **On this computer**: a new folder of notes, with a git repository in it
    (see [New vault on this computer](#new-vault-on-this-computer)).
  - **On GitHub**: a new private repository on GitHub (see
    [New vault on GitHub](#new-vault-on-github)).
  - **On Mahfouz** {% include since.html v="0.33.0" %}: a vault Mahfouz keeps and syncs for you, no
    GitHub needed (see [New vault on Mahfouz](#new-vault-on-mahfouz)).
- **Open existing**
  - **Folder**: a folder of notes you already have, or an empty one.
  - **GitHub repository**: clone a repository you already keep notes in (see
    [Opening a GitHub repository](/guide/web-github/#opening-a-github-repository)).
  - **Markdown file** {% include since.html v="0.30.0" %}: open one `.md`
    file without a vault (see [Open Markdown files](#open-markdown-files)).
    Desktop app only.
- **On Mahfouz** {% include since.html v="0.36.0" %}, only when it has something to list: your
  [vaults on Mahfouz](#new-vault-on-mahfouz) that aren't on this device
  yet, and those you [deleted](#restoring-a-deleted-vault) in the last 30
  days.

What you see depends on where you run Mahfouz:

| | On this computer | On GitHub | On Mahfouz {% include since.html v="0.33.0" %} | Folder | GitHub repository |
|---|---|---|---|---|---|
| Desktop app | Yes | Yes | Yes | Yes | Yes {% include since.html v="0.13.0" %} |
| Web | No | Yes | Yes | Chrome, Edge and other Chromium browsers | Yes |

On the web, **Folder** needs a browser that can open folders on your
computer (see [Mahfouz on the web](/guide/web/)). A browser that can neither
open a folder nor keep a GitHub vault says so and links to the desktop app.

**Add vault…** in **Settings → Vaults** opens the same choices as a dialog.
So do **File → Add Vault…** on the desktop app
(<kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd>; <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd>
on the web) and **Add vault…** in the Sidebar's menu and the phone's
**⋯** menu. With no vault open, where the choices already fill the window,
the key moves to the first of them. {% include since.html v="0.22.0" %}

### Recent vaults

{% include since.html v="0.13.0" %} Vaults you remove from Mahfouz are
listed under **Recent**, on the left of **Choose a vault** and of **Add
vault…**, newest first (up to 10). The list is kept on this computer only,
not in any vault. A vault kept in the browser's storage on the web isn't
listed, since removing it deletes it.

Click a vault to open it again: Mahfouz asks you to pick its folder, starting
at the folder it was in on the desktop app. Right-click it, or click **⋯**,
for **Open…**, **Reveal in Finder** and **Copy path** (desktop app only), and
**Remove from Recent**, which forgets it without touching the folder.

## New vault on this computer

{% include since.html v="0.13.0" %} On the desktop app, **On this computer**
makes a vault in a new folder:

1. Type a name for the vault.
2. Click **Choose folder…** and pick where the vault's folder goes. It must
   be a new or empty folder: one that already holds files is refused and
   left untouched. To use notes you already have, choose **Open existing →
   Folder** instead.
3. Click **Create vault**.

If the folder is synced by iCloud Drive (including Desktop and Documents
when iCloud's **Desktop & Documents Folders** is on), Dropbox, OneDrive,
Google Drive or Box, Mahfouz warns you first. The sync service and git can
both change the same files and damage the vault's history, so a folder
outside them is safer; to keep a copy elsewhere, back the vault up to GitHub
instead. You can still create the vault there.

## Opening a GitHub repository on the desktop app

{% include since.html v="0.13.0" %} On the desktop app, **GitHub
repository** under **Open existing** clones a repository you already keep
notes in. On the web it's kept in the browser instead (see [Opening a GitHub
repository](/guide/web-github/#opening-a-github-repository)).

1. Sign in with GitHub and install the Mahfouz app on the repository, as for
   [New vault on GitHub](#new-vault-on-github).
2. Pick the repository from the list. Type in the filter to narrow it down;
   repositories already open in Mahfouz are listed first, under **Open in
   Mahfouz**, and picking one offers **Switch to it** instead of a second
   copy. Each account's repositories fold away with the arrow beside its
   name.
3. Check the folder under the list. Mahfouz clones the repository into a new
   folder named after it, such as `~/Documents/notes`, inside the folder it
   shows; it starts at the folder your last clone went into. Click **Change
   folder…** to pick another. If that folder already has one with the same
   name, Mahfouz says so, with **Choose another folder…** and **Reveal in
   Finder**: the clone always takes the repository's name, so it never
   renames it. A folder that's a vault, or inside one, is refused too.
4. Click **Clone**. The first time, Mahfouz asks you to confirm the folder.
   If the repository is public, it asks first, since everything you add to
   the vault becomes public once it syncs.

While it clones, Mahfouz shows how far it has got: checking access,
downloading (with how much has arrived) and unpacking. Close the dialog with
**×** to keep working: the clone carries on, and a notification says when
it's done, with **Open vault**.

The clone and every sync after it use this computer's own SSH key, not your
GitHub sign-in. Mahfouz checks that the key works before it clones; if it
doesn't, it says how to fix it, and **Check again** tries again. A clone that
fails says why (a dropped connection, a full disk), with git's own message
under **Details**, and leaves nothing behind.

## New vault on GitHub

{% include since.html v="0.13.0" %} **On GitHub** creates a private
repository and makes it a vault. It needs a GitHub sign-in with the Mahfouz
app installed on the account or organization that will own the repository
(see [Signing in to GitHub](/guide/github/), or [on the
web](/guide/web-github/#signing-in-with-github)). Mahfouz walks you through
both if you haven't done them yet.

1. {% include since.html v="0.25.0" %} Choose the **Owner**: your own
   account, or an organization the Mahfouz app is installed on. Nothing is
   picked for you, so a vault never lands in an organization by habit. To
   use an organization that isn't listed, choose **Install Mahfouz on
   another organization…** at the bottom of the list.
2. Name the repository. It's always private; Mahfouz never creates a public
   one. In an organization, private still means more than you: the
   organization's owners can see the repository, and so can its members
   if the organization's base permission allows it. Mahfouz says so when
   you pick one.
3. On the desktop app, also click **Choose folder…** and pick the folder the
   vault lives in on this computer. It must be a new or empty folder: one
   that already holds files is refused and left untouched, so its files and
   history are never pushed. To back up notes you already have, open their
   folder with **Open existing → Folder** and connect it to GitHub from
   there. {% include since.html v="0.13.0" %} The first push uses this
   computer's SSH key, not your GitHub sign-in, so Mahfouz checks that it can
   push before it creates anything on GitHub. If the check fails, no
   repository is created: the vault stays on this computer, and Mahfouz says
   what to fix.
4. On the web, the vault is kept in the browser's storage, like a [cloned
   repository](/guide/web-github/#where-a-github-vault-lives).

{% include since.html v="0.25.0" %} Some organizations don't let members
create private repositories. If GitHub refuses, Mahfouz says so under
**Owner** and nothing is created: ask an owner of the organization, or
choose another owner.

If the repository was created but the first push failed, **Try again**
pushes to that same repository instead of creating another.

On the web, if the Mahfouz app was installed for selected repositories only
and can't reach the new repository yet, Mahfouz says so: click **Open
installation settings**, give the app access to it, then click **Try
again**.

## New vault on Mahfouz {% include since.html v="0.33.0" %} {#new-vault-on-mahfouz}

**On Mahfouz** makes a vault that Mahfouz keeps for you and syncs across
your devices, on the web and the desktop app, with no GitHub account. Its
history is kept as with any vault, and [agents](/guide/external-agents/),
[publishing](/guide/publishing/), [workflows](/guide/workflows/) and
[note sharing](/guide/sharing/) work with it.

1. Sign in, if you aren't: **Continue with Google**, **Continue with
   Microsoft** or **Continue with GitHub**. Any of them works, on the
   desktop app too (see [Signing in](/guide/account/#signing-in)).
2. Name the vault. Mahfouz keeps the name, and shows it when an agent asks
   to use the vault. The storage behind it has a name nobody sees, with
   nothing of yours in it.
3. On the desktop app, also click **Choose folder…** and pick where its
   copy on this computer goes. On the web, its copy is kept in the browser's
   storage.
4. Click **Create**. Mahfouz makes the vault, then copies it here and opens
   it on a first note.

The vault is private: only you can open it. Mahfouz keeps it in a private
GitHub repository that only Mahfouz's own app can reach, in an organization
Mahfouz owns. It has one owner for now; to work with someone on a note,
[share the note](/guide/sharing/). For now, sharing a note from a vault on
Mahfouz needs a GitHub account linked to yours (see
[Sign-in methods](/guide/account/#sign-in-methods)).
[Agents](/guide/online-agents/#vaults-on-mahfouz) don't: you can connect
one with the account you signed in with. {% include since.html v="0.33.0" %}

How many vaults you can have, and how much space each takes, depends on your
[plan](/guide/plan/). The step says both before you create one, and
**See plans** opens Settings → Plan when you're at the limit. You can make
up to five a day.

If the vault was made but copying it here failed, **Try again** copies that
same vault instead of making another. Closing the window while it's being
made keeps it: it opens once it's ready.

To open a vault on Mahfouz on another device {% include since.html v="0.36.0" %}, sign in with the same
account there. **Choose a vault** and **Add vault…** list it under **On
Mahfouz**:

- On the web, click **Open**: it's copied into the browser's storage and
  opens.
- On the desktop app, click **Open…**, then **Choose folder…** to pick where
  its copy goes, and **Copy and open**. If its folder is already on this
  computer, click **Open that folder…** instead.

### A vault on Mahfouz in Vault Settings {#a-vault-on-mahfouz-in-vault-settings}

In **Vault Settings → Storage**:

- **Sync** says **On Mahfouz** instead of a repository, with **Sync now**
  and no **Disconnect**.
- **Space** shows how much of your plan's space the vault uses. A full
  vault keeps saving your changes on this device, but they don't sync until
  there's room: delete files you don't need, or choose a bigger plan.
- **Download a copy** saves the vault's notes and files as a .zip. Its
  history isn't in it; on the desktop app, the vault's folder has it.
  On the web, your browser downloads the file and shows its progress, so
  a large vault doesn't slow Mahfouz down
  {% include since.html v="0.36.0" %}. Keep the tab open until the download
  starts.
- **Remove vault…** removes this device's copy only. The vault stays on
  Mahfouz. On the desktop app the folder is kept; on the web the browser's
  copy is deleted.
- **Delete vault…** deletes it from Mahfouz. Nobody can open it from then
  on, on any device, and its notes and their history are deleted for good
  after 30 days. Until then you can
  [restore it](#restoring-a-deleted-vault) {% include since.html v="0.36.0" %}. Download a copy first. Its published pages stay online
  until you [unpublish](/guide/publishing/) them. On the desktop app, the
  vault's folder on this computer is kept, with its history.

On the desktop app, **Rename…** under **Folder** also renames the vault on
Mahfouz, so agents see the new name.

In **Vault Settings → Collaborators**, a vault on Mahfouz says **Only you**,
with a link to sharing a note.

### Restoring a deleted vault {% include since.html v="0.36.0" %} {#restoring-a-deleted-vault}

A vault you delete from Mahfouz can be restored for 30 days, with all its
notes and their history. **Choose a vault** and **Add vault…** list it under
**On Mahfouz**, with the day it's removed for good.

1. Click **Restore** beside the vault.
2. On the web, its copy comes back into this browser and opens. On the
   desktop app, choose where its copy goes and click **Copy and open**, or
   click **Open that folder…** if you still have the folder that deleting it
   left on this computer.

It syncs again from then on, on your other devices too, and an agent or
workflow that worked with the vault can use it again.

- **Your plan's vaults are all in use:** a deleted vault doesn't count
  toward your [plan](/guide/plan/), but a restored one does. **Restore** is
  off until you delete another vault or change your plan.
- **After 30 days**, the vault and its history are gone, and nobody can
  bring them back.

Deleting your Mahfouz account deletes your vaults on Mahfouz at once, with
nothing left to restore (see
[Delete your account](/guide/account/#delete-your-account)).

## A new vault's first note

{% include since.html v="0.13.0" %} A vault you make with **On this
computer**, **On GitHub** or **On Mahfouz** opens on a first note, untitled, with the cursor
in its title. Nothing is saved until you type in it.

Under its title, a **Next steps** card lists what to try: type <kbd>/</kbd>
for headings, lists and tables, type <kbd>[</kbd><kbd>[</kbd> to link to
another note, **Import…** to bring notes in from Notion or a folder (desktop
app), and **Back up to GitHub…** to keep a private copy there (when the vault
isn't on GitHub yet). The card isn't part of the note. Close it with **×**
and it doesn't come back on this computer.

## Open Markdown files

{% include since.html v="0.14.0" %} The desktop app opens `.md` and
`.markdown` files. Double-click one in Finder or File Explorer, or choose
**Open With → Mahfouz**, and Mahfouz opens it.

{% include since.html v="0.30.0" %} You can also open them from inside
Mahfouz: choose **File → Open Markdown File…**, press <kbd>Mod</kbd><kbd>O</kbd>, or
pick **Open Markdown file…** in the command palette. With no vault open, the
**Markdown file** tile in [Choosing a vault](#choosing-a-vault) does the same.
The dialog lists only `.md` and `.markdown` files, and you can pick several at
once. Each one opens the same way as from Finder:

- **A note in one of your vaults** opens as that note.
- **A file in a vault that isn't a note yet** opens with *This file is in
  ⟨vault⟩ but isn't a note yet.* Click **Make it a note** to add it to the
  vault.
- **Any other file** opens in a tab of its own, outside any vault.

### Files outside your vaults

A file outside your vaults opens as just that file. Your edits save
straight to it, with no history. It has no attributes, backlinks, comments,
publishing or sharing, and its `[[wikilinks]]` and `@mentions` don't lead
anywhere. A strip at the top offers two ways to bring it in:

- **Open folder as vault** opens the folder around the file as a vault: the
  root of the git repository it's in, or the file's own folder when it isn't
  in one. Mahfouz asks first. It won't open your home folder, Downloads,
  Desktop or Documents this way, unless that folder is a git repository.
- **Import into…** copies the file into a vault you pick, as a new note.
  The original file stays as it is.

These tabs don't reopen after you quit Mahfouz.

### Make Mahfouz the default Markdown app

- **macOS**: in **Settings → General → Default Markdown app**, click **Make
  Mahfouz the default**. macOS asks you to confirm; once you do, the setting
  reads **Mahfouz is the default**.
- **Windows**: right-click a Markdown file, choose **Open with → Choose
  another app**, pick Mahfouz and select **Always**.
- **Linux**: use your file manager's **Open With** (or the file's
  **Properties**), or run `xdg-mime default` with Mahfouz's `.desktop` file
  for `text/markdown`.
