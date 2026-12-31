---
layout: guide
title: "Git & sync"
since: "0.2.0"
description: "How Mahfouz uses git, syncing with a remote, and Git LFS for large media."
permalink: /guide/git/
---

## Git

Mahfouz needs git 2.20 or newer. If your machine has one, Mahfouz uses it
and installs nothing. On a Mac, the stub at `/usr/bin/git` only counts once
the Command Line Tools are installed. The Linux `.deb` and `.rpm` packages
install git as a dependency, so on Linux the screen below mostly matters
for the AppImage.

When Mahfouz finds no usable git at startup, it shows a **Git is required**
screen instead of opening your vaults:

- **Install** downloads Mahfouz's own copy (about 25–70 MB depending on
  your platform). **Retry** repeats a failed download.
- Or install git yourself, using the command the screen shows for your
  system:
  - macOS: `xcode-select --install` (Apple's Command Line Tools)
  - Linux: `sudo apt install git` or `sudo dnf install git`
  - Windows: Git for Windows from git-scm.com

  On a platform where Mahfouz can't install its own copy, this is the only
  option.
- **Check again** finds a git you installed yourself, without restarting.

Mahfouz's own copy:

- **Where it lives**: with the app on this computer, never inside your vault.
- **Updates** come with app updates. When a release bumps the bundled git,
  Mahfouz installs it in the background and starts using it on the next
  launch, then removes the old copy. Mahfouz never uses a copy of its own
  git that is too old to be safe.
- **Sign-in**: on macOS and Windows the bundled git uses Git Credential
  Manager. Background syncs never pop up a sign-in window; **Sync now** may,
  so a sync you start can ask you to sign in. On Linux there's no bundled
  helper: configure your own (`git config --global credential.helper …`, or
  ssh-agent).

To see which git is in use, open **About Mahfouz**: it shows the git
version and whether it's the system's or Mahfouz's own.

## Git sync & remotes

Vault Settings → **Storage** → **Sync** {% include since.html v="0.19.0" %}:

- **Back up to GitHub…**: with no remote, this comes first. It connects
  the vault to a private GitHub repository (see
  [Creating a repository for a vault](/guide/github/#creating-a-repository-for-a-vault)).
- **Connect a remote**: second, paste a `git@…`, `https://…`, or
  `ssh://…` URL and click **Connect**.
  - If the remote is empty, your local content is pushed as the initial
    commit automatically.
  - If the remote already has content, you're asked to choose which copy
    to keep: the remote's (hard-resets your local vault to match it) or
    yours (force-pushes your local content over it). Pick carefully: both
    directions are destructive to whichever side loses. **Cancel**
    disconnects the remote. {% include since.html v="0.19.0" %}
  - To sync with a repository on this computer or a network drive, set it
    with git: `git remote add origin <path>` in the vault's folder. Mahfouz
    [asks you to allow the folder](/guide/when-sync-fails/#vault-local-folder)
    before it syncs. {% include since.html v="0.36.0" %}
  - Until you choose, nothing syncs with the remote, and the vault's sync
    icon reads **Choose a copy**. Leaving the choice open doesn't cancel it:
    it's still there under **Storage** or **Collaborators** when you come
    back, even after a restart. {% include since.html v="0.22.0" %}
- Once connected, it shows the repository and its sync status.
- **Sync now**: pulls, then pushes, immediately.
- **Change location…**: syncs the vault with another repository instead
  (see [Changing where a vault syncs](#changing-where-a-vault-syncs)). {% include since.html v="0.33.0" %}
- **Disconnect**: stops syncing with the remote. The vault stays on disk.
- Once connected, Mahfouz keeps syncing on its own:
  - It pushes about 60 seconds after each commit.
  - Every 5 minutes, when the app regains focus and when you come back
    online, it pulls, then pushes anything still waiting. A push that failed
    (offline, a sign-in problem) is retried this way, and at the next launch.
  - A vault whose remote repository isn't found stops syncing in the
    background until you fix it (see
    [When sync fails](/guide/when-sync-fails/#the-remote-repository-wasnt-found)). {% include since.html v="0.13.0" %}
  - When you close the window or quit, it saves, commits and pushes first.
    A quit the system starts (logging out, shutting down) doesn't wait;
    those commits go out at the next launch. {% include since.html v="0.12.0" %}
  - If that takes more than a moment, a dialog shows what it's waiting
    for. **Quit now** quits without waiting (anything not pushed goes out
    at the next launch), and **Don't quit** keeps Mahfouz open. {% include since.html v="0.13.0" %}
- **When both sides have new commits**: Mahfouz combines them in a "Merge
  remote changes" commit. That includes a note changed on both sides, when
  the two sides changed different attributes or different lines: for
  example, two people editing different cells of one database row, or
  adding values to the same multi-select cell. A quiet "Merged … from
  GitHub" entry in the [notification center](/guide/notifications/) lists
  those notes. If the same attribute or the same (or a neighbouring) line
  changed on both sides, sync stops, and you choose what to keep in the
  Merge tab (see [When sync fails](/guide/when-sync-fails/#this-note-changed-here-and-on-github)). {% include since.html v="0.12.0" %}
- **Authentication** is entirely your local git setup's problem: ssh-agent,
  the `gh` CLI, your OS keychain, whatever `git push`/`pull` from a
  terminal in that folder already uses. Mahfouz never stores or sees a token.
- If a sync fails, see [When sync fails](/guide/when-sync-fails/).
- To keep a vault's contents encrypted on GitHub, see
  [Encrypted vaults](/guide/encryption/).
- The icon in each vault's Sidebar header shows its current sync state
  (see [The vault icon](#the-vault-icon)).

### Who commits are by, and signing them {% include since.html v="0.36.0" %} {#commit-author-and-signing}

Every commit carries a name and an email address, which everyone who can
read the repository sees. There are two places to set them:

- **Settings → General → Commits** sets them for every vault on this device
  that doesn't set its own.
- **Vault Settings → Storage → Commits** sets them for one vault, on this
  device only.

Each row says where its value comes from. Mahfouz uses the first of these
that's set: the vault's own, your default from Settings → General, your git
config (desktop app), then your GitHub account. With none of them, commits
are by **Mahfouz &lt;noreply@mahfouz.app&gt;**. A change applies to new
commits only.

**Use default** (**Use automatic** in Settings → General) takes your choice
back. These settings stay on this device: the vault's in its `.git/config`,
where git in a terminal uses it too, and the default with the app. Neither
is ever synced.

In the desktop app, commits can be **signed** too, so GitHub shows them as
**Verified**. Under **Commits**, click **Change…** in the signing row, and
pick an **SSH key** or a **GPG key**, or **Don't sign**. **Save** tries the
key first, and says why if it can't sign. Until you choose, Mahfouz follows
your git config (`commit.gpgsign`).

- GitHub shows **Verified** once the key is added to your account as a
  signing key and your commit email is one of the account's addresses.
- Mahfouz commits on its own as you work, so a key that asks for a
  passphrase or a touch can ask often. A key in ssh-agent or gpg-agent
  doesn't.
- If a commit can't be signed, or the key hasn't answered after a minute,
  it's made unsigned, so your notes keep syncing. A notification says why,
  and the next commit tries the key again. A repository that only accepts
  signed commits refuses the push.

Commits made in the web app can't be signed. In a vault Mahfouz keeps, and
in an organization's vault you reach without GitHub, Mahfouz sets the author
and it can't be changed.

### Moving a vault to another repository {% include since.html v="0.33.0" %} {#moving-a-vault}

Mahfouz keeps a vault's agents, published pages, shared notes and
workflows with the vault, not with its repository. When you connect a
vault to a new, empty GitHub repository, it asks whether to take them
along: **Move this vault to *owner/name*?**, with what moves (for example,
"2 agents", "5 published pages").

- **Move** takes them to the new repository. Pages keep their addresses,
  agents keep working, shared notes save to the new repository and
  workflows run there.
- **Not now** moves nothing. Until you move, the vault can't publish from
  the new repository: Mahfouz says the pages are still with the old one.
  Vault Settings → **Storage** keeps a **Move…** button under **Agents,
  pages and workflows** for when you're ready.
- You need to be an admin of both repositories, the old one and the new
  one. Mahfouz says which one you're missing.
- The new repository can't hold another vault's agents or pages. Pick an
  empty one, or connect back to the old one.
- A vault an organization holds moves with the organization's own tools,
  not this way.

The same question comes up after a plugin moves your notes to a new
private repository, such as [Encrypted vaults](/guide/encryption/).
Renaming a repository or transferring it on GitHub needs no move: Mahfouz
follows it.

### Changing where a vault syncs {% include since.html v="0.33.0" %} {#changing-where-a-vault-syncs}

A vault that syncs with your own git remote can move to another one:
another account, another host, or the same repository by SSH instead of
HTTPS. In Vault Settings → **Storage** → **Sync**, click **Change
location…** and enter the new URL (`git@…`, `https://…` or `ssh://…`).
On the web, the new location must be a GitHub repository, as its URL or
`owner/repo`.

Nothing is pushed or deleted until you confirm with **Change location**.

- If the new location is empty, Mahfouz pushes the vault there.
- If it already has notes, you choose which copy to keep. The question
  says whether that copy shares the vault's history, and how many changes
  each side has that the other doesn't.
  - **Keep this computer's** sends its changes to the new location.
  - **Keep** followed by the other copy's host, such as **Keep GitHub's**,
    replaces this computer's notes with that copy.
  - **Cancel** keeps syncing with the old location. Nothing changes.
- If the new location can't be reached, the vault keeps syncing with the
  old one.
- For a GitHub repository, the **Move agents, published pages and
  workflows too** switch is on. They follow the vault to the new repository, so their
  links and connections keep working (see
  [Moving a vault to another repository](#moving-a-vault)).

Once it's done, Settings says **Now syncing with** the new location.

### Moving a vault off Mahfouz {% include since.html v="0.33.0" %} {#moving-off-mahfouz}

A vault kept privately by Mahfouz can move to a repository of your own.
In Vault Settings → **Storage**, click **Move to your own repository…**
and enter your repository's address.

Moving a vault off Mahfouz takes a GitHub account. Without one, the
dialog asks you to link GitHub in Settings → **Account** (or to sign in
with GitHub, if you're signed out), and **Move** stays off until you do.

On the desktop app the address can be any repository you own, over SSH
or HTTPS; on the web, a GitHub repository, as its URL or `owner/repo`. An `http://` address is refused, and so is
one with a password or token in it: your git credentials sign you in.

Two switches come on:

- **Move agents, published pages and workflows too**: they follow the
  vault to your repository. Turn it off, and when the move lands its
  agents are disconnected and its published pages are taken down.
  Outside GitHub they can't follow, and the dialog says they stop.
- **Delete the copy on Mahfouz**: once the move lands, the copy on
  Mahfouz is deleted 30 days later and stops counting toward your
  account's space. Turn it off to keep the copy on Mahfouz.
  There's no option to download or keep it after the move.

If your repository already has notes, you choose which copy to keep, as
for [Change location](#changing-where-a-vault-syncs). Keep the other
repository's copy, and the copy on Mahfouz is kept whatever you chose:
this computer's notes weren't sent anywhere else.

A card shows the move's progress, step by step:

1. Check the location.
2. Send the vault's history.
3. Move agents and pages (or stop them).
4. Schedule the deletion.

If a step fails, nothing is deleted and the vault keeps syncing as it
did. A move that stopped after the vault's history was sent can be
retried. Until then, **Storage** says the agents, published pages and
workflows are still with the vault on Mahfouz, and **Move to your own
repository…** opens again with your repository filled in.

After the move:

- New commits use your own git name and email.
- Your other devices are told where the vault moved, and offered
  **Change location** to follow it.

Moving a vault onto Mahfouz isn't supported yet.

On the web, GitHub vaults sync differently: see [Syncing](/guide/web-github/#syncing) under
[Mahfouz on the web](/guide/web/).

## Sync status {% include since.html v="0.12.0" %} {#sync-status}

Mahfouz shows how far your changes have travelled: saved on this device,
committed, or pushed to the remote.

### The vault icon

Each vault's header in the Sidebar starts with an icon. A vault connected to
a remote shows a cloud:

- **Cloud with a check**: synced. Everything is pushed.
- **Gray cloud with an up arrow**: changes are waiting to push.
- **Blue cloud with a spinning ring**: syncing (pushing or pulling).
- **Red cloud with "!"**: the last sync failed. Hover the icon for details,
  and use **Retry** on the sync notice (see
  [When sync fails](/guide/when-sync-fails/)).

A local-only vault, with no remote, shows a computer icon instead.

**Settings → Vaults** lists each vault's status: **Local only**,
**Connected**, or, after a failed sync, what failed, such as **Push failed**
or **Remote not found**. Hover the status for details. {% include since.html v="0.13.0" %}

Click the cloud to sync now. Hover it to see when the vault last pushed and
last pulled.

### The note mark

Each note shows a mark before its title, in the Sidebar and on its tab.
A note without a [page icon](/guide/notes/#page-icons) shows a cloud in the
same style:

- **Cloud with a check**: pushed.
- **Cloud with an up arrow**: committed, but not pushed yet.
- **Dashed cloud with a dot**: changes not committed yet.
- **Red cloud with "!"**: the push failed.
- **Red cloud with ×**: the note conflicts with the remote (see
  [When sync fails](/guide/when-sync-fails/#this-note-changed-here-and-on-github)).

A note with a page icon keeps its emoji and gets a small dot at the emoji's
top right instead:

- **Gray dot**: not committed.
- **Blue dot**: not pushed.
- **Amber dot**: the push failed.
- **Red dot**: conflict.
- **No dot**: pushed.

While a note's changes are being pushed, its mark briefly turns into the
blue syncing cloud. A failed push or a conflict pulses three times when it
first appears.

In a local-only vault there's nothing to push, so notes show only
uncommitted changes. A [disk-only note](/guide/history/#auto-commit-and-disk-only-notes)
keeps its own drive glyph.

### The save chip

The bottom bar's save icon shows the note's sync state as a cloud, and
pointing at it reads the state after **Saved**: **Saved · Not committed**, **Saved · Not pushed**, **Saved · Pushing…**,
**Saved · Pushed**, **Saved · Push failed** or **Saved · Conflict**.

## Git LFS for large media

If a vault will hold large media files, turn on the **Git LFS** switch in
Vault Settings → **Storage** → **Media** {% include since.html v="0.19.0" %}.
It sets up Git LFS for this vault and adds the tracking rules to
`.gitattributes` for you. Once on, the switch stays locked on: turning
LFS off would strand the files already stored with it. On a fresh clone
of a vault that uses LFS, **Finish setting up on this computer** sets up
Git LFS here too. This is opt-in per vault, and only affects files
added *after* you enable it; existing committed media isn't migrated
retroactively.

`git-lfs` itself doesn't need to be installed separately: turn on the
**Git LFS** plugin in Settings → Plugins and Mahfouz downloads and
manages it for you (no Homebrew required; currently Macs only, Apple
Silicon or Intel). If you already have `git-lfs` on your system PATH (e.g. via
Homebrew), Mahfouz detects and uses that instead.
