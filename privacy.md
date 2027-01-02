---
layout: page
title: Privacy
description: "Your notes stay on your computer. They go to a cloud or an AI only when you choose: a Git remote, a vault on Mahfouz, an AI agent, or a published page."
permalink: /privacy/
---

*Effective 2 January 2027*

Your notes are files in a folder on your computer, and that's where they
stay. None of it leaves your computer, and none of it goes to an AI, until
you choose one of the options on this page. One of those options, a [vault
on Mahfouz](#vaults-on-mahfouz), is a vault that Mahfouz stores for you.

Mahfouz sends error reports, timings and usage counts to help find bugs,
never with your notes in them, and you can turn that off: see [Error
reports and usage counts](#error-reports-and-usage-counts). You need an
account only for features that say so, such as a vault on Mahfouz. We don't
sell or share data about you, and we don't use it for advertising.

This policy is from Influpert LLC, the company that makes Mahfouz. It
covers the desktop app, the web app at [web.mahfouz.app](https://web.mahfouz.app),
published pages, published forms and this website, mahfouz.app.

## What stays on your computer

- **Your notes, attachments and history.** A vault is a folder and a git
  repository on your disk. Every version git keeps is there too.
- **Your settings.** Vault settings are in the vault's `.config/` folder;
  the rest are stored on this computer.
- **Your keys.** AI API keys and your GitHub sign-in are kept in the
  macOS keychain.

## What leaves, and only when you choose

| You choose to… | What's sent | Where it goes |
|---|---|---|
| [Sync with a remote](/guide/git/) | The vault's commits | The Git remote you set, such as a private GitHub repository |
| [Make a vault on Mahfouz](#vaults-on-mahfouz) {% include since.html v="0.33.0" %} | The vault's name, and its notes, attachments and history | Mahfouz, which stores the vault in a private GitHub repository it owns |
| [Sign in to GitHub](/guide/github/) | Requests to create and list repositories | GitHub |
| Use the AI agent | The messages you send and the notes it reads to answer | The provider whose API key you add: Anthropic, OpenAI or OpenRouter |
| [Connect an external agent](/guide/external-agents/) | What the agent reads in the vaults you tick | That agent, such as Claude Code or Codex |
| [Publish a note](/guide/publishing/) | That one note and its images | A public page, at the link you share |
| [Publish a form](/guide/forms/) | The form note, its questions and their options, but never the database's name or column names | A public form at `f.mahfouz.co`; the answers people send come back to your vault |
| [Send feedback](/guide/feedback/) | What you write, plus the app version, operating system and CPU architecture if you leave **Include diagnostics** on, and your GitHub login if you tick **Include my GitHub login** | A public GitHub issue, filed through Mahfouz's server |
| [Connect a calendar](/guide/calendar/) {% include since.html v="0.33.0" %} | Requests to read your calendar list and events | Google or Microsoft, through Mahfouz's server |
| [Install a plugin](/guide/plugins/) | Requests for the plugin and its files | The repository it's shared from, and the hosts the plugin lists |

Each of these is off until you turn it on:

- **Sync.** A vault you make on this computer has no remote. Until you add
  one, its commits stay on your computer. A vault you make on GitHub or on
  Mahfouz syncs there from the start.
- **The AI agent.** It does nothing until you add your own API key in
  Settings → AI. It then talks to that provider directly, under that
  provider's terms. Mahfouz isn't in between and sees none of it.
- **External agents.** **Allow external agents (MCP)** is off until you
  turn it on, and each agent reaches only the vaults you tick. On the
  desktop, agents connect to the app on your computer only. You choose
  which of their edits wait for you: see [Ask before
  changes](/guide/external-agents/#ask-before-changes).
- **Publishing.** Only the note you publish goes out, with its images and the
  files of the [theme](/guide/themes/) it uses, if you made one. The rest of the
  vault, its settings and [people](/guide/people/#privacy) are never sent.
- **Plugins.** A plugin is installed only after you approve it, and it
  can reach only the web addresses it lists.

To stop sharing, remove the remote, delete the API key, revoke the agent,
uninstall the plugin or [unpublish](/guide/publishing/) the note. To stop
keeping a vault on Mahfouz, [delete it or move it](#vaults-on-mahfouz).

## The desktop app checks for updates

The desktop app downloads `mahfouz.app/version.json` to see whether a
newer version is out. The request sends nothing about you or your notes.

## Error reports and usage counts

Unless you turn it off, the desktop app and the web app send:

- **Errors and crashes:** the kind of error, its code, and where in the
  app's code it happened, without the error's message. A desktop crash is
  sent the next time you open the app, with the app version, operating
  system and CPU architecture.
- **Timings:** how long opening the app, syncing, saving, committing and
  pushing take.
- **Counts** of features used, from a fixed list, such as "a note was
  created from the sidebar".
- **Your app and system:** the app's version and, each time it opens,
  the operating system and its version (macOS 15, Windows 11, Ubuntu
  24.04; in the web app only when the browser tells it), and on the
  desktop the chip and whether it was installed with Homebrew.
- **A random id for that computer or browser**, not tied to your GitHub
  account or to you.

Note text, titles, attributes, file paths, vault and repository names,
tags, people, commit messages, the plaintext of encrypted notes, your
GitHub account, email address and tokens are never sent, and the screen
is never recorded. Everything sent is built from a fixed list in the app's
code: anything not on it is dropped first.

It goes to Datadog, in the United States, and is kept for at most 30 days.
It's on by default. Turn it off in **Settings → General → Help improve
Mahfouz**: nothing more of the above is sent from that computer or browser,
and its random id is deleted. A crash that happened while it was on is still
reported the next time you open the app. See [Help improve
Mahfouz](/guide/telemetry/).

## Google Fonts in themes {#google-fonts-in-slides-templates}

A [theme](/guide/themes/#brand) can use a Google Fonts family, such as Inter.
The font then loads from Google when you present a deck or export it as PDF,
and in readers' browsers when they open your site. Each load
sends that computer's IP address and the font's name to Google, under
[Google's privacy policy](https://policies.google.com/privacy). It sends
no note content. Editing a theme loads nothing from Google, and a Word file
only names the font.

To avoid it, choose a `.woff2` font file instead of a Google family: it's
copied into the vault's `files/` folder and never fetched from Google.

## On the web

At [web.mahfouz.app](https://web.mahfouz.app), a folder you open is read and
written by the browser directly. A [GitHub vault](/guide/web-github/) is
kept in the browser's storage, and its sync passes through Mahfouz's
server on its way to GitHub without being stored. The AI agent is
desktop-only. See [Mahfouz on the web](/guide/web/).

## Vaults on Mahfouz {% include since.html v="0.33.0" %} {#vaults-on-mahfouz}

A [vault on Mahfouz](/guide/vaults/#new-vault-on-mahfouz) is one you ask
Mahfouz to store and sync for you. You get one only by choosing **On
Mahfouz** when you make a vault. Vaults on your computer, in your own GitHub
repositories or on another Git remote aren't stored this way.

- **What's stored, and where.** The vault's notes, attachments, settings
  and history are kept in a private repository on GitHub, in a GitHub
  organization that Mahfouz owns. GitHub stores it for us, as our
  subprocessor. Each device you open the vault on has its own copy too.
- **Who can reach it.** You, signed in to your Mahfouz account, and Mahfouz,
  through a GitHub App used only for these repositories. Mahfouz's server
  uses that app to sync the vault and to run what you turn on for it, such
  as agents, workflows and note sharing. Anyone you share a note with, and
  any agent you connect, reaches what you gave them. The vault isn't
  end-to-end encrypted, so Mahfouz and GitHub are technically able to read
  it.
- **What Mahfouz keeps outside the repository.** The vault's name, your
  Mahfouz account ID, which repository it's in, when you made it and, if you
  delete it, when. It also keeps a random key made for the vault. The
  vault's commits are made as "Mahfouz", with an address built from that key
  instead of your name and email address. The repository's own name is random
  too.
- **Agents.** If you let an agent work in the vault [while Mahfouz is
  closed](/guide/online-agents/), Mahfouz's server, on Cloudflare, also keeps
  a working copy of the vault for it. The server deletes that copy when the
  last such connection to the vault ends, because you disconnect it or it
  expires. Deleting the vault doesn't end a connection. A snapshot of the
  copy can stay on Cloudflare for up to 30 days more.
- **Downloading a copy.** **Download a copy** in Vault Settings → Storage
  saves the vault's notes and files as a .zip, without their history.
- **Deleting the vault.** Once you choose **Delete vault…** in Vault
  Settings → Storage, nobody can open the vault from Mahfouz. Mahfouz deletes
  its repository 30 days later, and then the vault's name, your account ID
  and the key from its record of the vault. Pages you published from the
  vault stay online until you unpublish them. **Remove vault…** is different:
  it removes the vault from that device only.
- **Deleting your account.** Mahfouz deletes the repositories of all your
  vaults on Mahfouz at once, without the 30 days. If GitHub can't delete one
  then, Mahfouz keeps trying.
- **Moving the vault.** When you [move a vault off
  Mahfouz](/guide/git/#moving-off-mahfouz), you choose whether the copy on
  Mahfouz is deleted 30 days later or kept. A copy you keep is deleted when
  you delete your account. The vault's name and your account ID stay in
  Mahfouz's record of the vault, even after you delete your account.
- **After a repository is deleted.** GitHub lets a deleted repository be
  restored for up to 90 days, so it can still hold the vault for that long.

## What Mahfouz's server keeps

Mahfouz's server runs on Cloudflare, at two addresses: `api.mahfouz.app`
answers the web app's and the desktop app's requests, and
`platform.mahfouz.app` signs you in. It keeps only these things, and only
once you use the feature:

- **Your GitHub sign-in on the web.** When you sign in to GitHub on the
  web, which happens at platform.mahfouz.app, the server keeps your GitHub
  account ID, username, name and avatar, and the GitHub tokens for your
  session, encrypted. Your browser holds a cookie on platform.mahfouz.app
  and one on api.mahfouz.app that identify the session. The session ends, and all of
  it is deleted, when you sign out or 30 days after you signed in.
- **Vaults on Mahfouz.** If you make one, the records and copies described
  under [Vaults on Mahfouz](#vaults-on-mahfouz).
  {% include since.html v="0.33.0" %}
- **Published pages.** A note you publish, its images and the page made
  from it are stored until you unpublish it, along with its title, link,
  your GitHub account ID and when it was published. When you unpublish,
  the note, its images and the page are deleted. A short record stays: the
  page's title, link, your GitHub account ID and when it was published and
  unpublished.
- **Sites.** When you [make a site](/guide/custom-domains/) of a published
  page, the server keeps its name, your own domain if you link one, your
  account ID and when you made it, until you remove it. A name you change or
  remove is kept with your account ID for 90 days more, so that nobody else
  can take it. If you delete your account, it's kept for those 90 days without
  your ID. If we take a site down for breaking the [terms](/terms/), its name
  stays blocked, and we keep that name with your account ID and the reason
  until you delete your account. {% include since.html v="0.35.0" %}
- **Form responses.** When you [publish a form](/guide/forms/), the
  answers people send, and the files they upload, wait in an encrypted
  inbox on the server until your app adds them to your vault, or, for a
  form you set to add responses while the app is closed, until your online
  agent connection's server adds and commits them to your repository. Your plan
  decides how long they wait: 10 days on Free, 30 on Pro, 90 on Max, and
  never more than 90 days. Once your app has added a response, it's
  deleted from the server a day later. On Pro and Max, a form can instead
  keep its uploaded files on the server, encrypted, where only you can
  open them; a kept file is deleted 30 days after no row in your vaults
  links it any more. Unpublishing the form, or deleting your account,
  deletes its waiting responses and kept files. The server also counts how
  many responses each form gets a month, for your plan's limit.
- **Reports about a page.** When you send a report from a published page's
  **Report this page**, or a form's **Report this form**, we receive the
  page's address, what you wrote and your email address if you gave one.
  We keep the report in our own private notes, to look into it and to
  reply to you. It isn't public, and the page's owner isn't told who sent
  it. {% include since.html v="0.34.0" %}
- **Agents on the web.** If you connect an agent such as claude.ai to
  Mahfouz on the web, which you approve at platform.mahfouz.app, the
  server keeps the connection you approved, with its
  tokens stored as hashes, for up to 30 days or until you revoke it. What
  the agent reads and writes passes through to your open tab and isn't
  stored.
- **App logos.** When you approve an app that uses the [API](/guide/api/),
  Mahfouz fetches the logo the app registered and stores it with that
  connection until you revoke it or the connection ends. {% include since.html v="0.36.0" %}
- **Calendar connections.** If you [connect a calendar](#calendars), the
  account's ID, email address, calendar names and the tokens that read
  them, encrypted, until you disconnect it or delete your account. Events
  aren't stored. {% include since.html v="0.33.0" %}
- **Your plan.** If you buy Pro or Max, the server keeps your Stripe
  customer ID and subscription ID, your plan, its billing period, its
  status (such as active or past due), when it renews or ends, and the IDs
  of any open payment disputes. It doesn't keep your card, email or billing
  address: Stripe does (see [Who else handles data](#who-else-handles-data)).
- **Request logs.** Like any web server, Cloudflare records requests to
  Mahfouz's server and published pages, including the IP address, the address
  requested and the time. We use these logs only to run the service and
  stop abuse, and they're kept for at most a few days.
- **Install counts.** Whether or not Help improve Mahfouz is on, the apps
  tell the server when they're installed or updated and, at most once a
  day, that they're in use, with only their version, whether they're the
  desktop or the web app and the day they were last counted. The server keeps only how many arrived each
  day, with no id, IP address or account. See [Sent even when it's
  off](/guide/telemetry/#always-sent).
- **Form visitors.** The person filling in a form needs no account and
  gets no cookie from Mahfouz. Their IP address is used only to limit how
  many responses one address can send, and is passed to Cloudflare
  Turnstile for its bot check. It isn't stored with the response or
  anywhere else by Mahfouz, apart from Cloudflare's request logs above.
  The form's owner, not Mahfouz, decides what a form asks and is
  responsible for what they collect with it and how they use it.
- **Push notifications for forms.** A notification about new form
  responses, or responses about to expire, holds only a count, never the
  form's name or an answer.
- **Server errors and timings.** The server sends its own errors and how
  long each request takes to Datadog, kept for at most 30 days. These
  record the kind of request, such as "a published page", never its
  address, so no page title or repository name is in them. The switch in
  Settings → General doesn't cover them.

## Cookies

Mahfouz's server sets cookies for signing in, and one for a reader's Light
or Dark choice on some published sites, and no others.

**Signing in to Mahfouz.** platform.mahfouz.app and api.mahfouz.app each set one that holds your
session for up to 30 days; platform.mahfouz.app sets one that lasts 10
minutes while signing in, or connecting a calendar, completes; and api.mahfouz.app sets one that
lasts 5 minutes while you're sent to sign in, and one that lasts a minute
when you sign out. The web app at web.mahfouz.app sets none.

**Published pages.** A page anyone can read sets no cookie when it's opened.
There are two exceptions:

- On a [site](/guide/custom-domains/), a reader who clicks **Light** or
  **Dark** gets one cookie on that site's address, `__Host-mf-scheme`. It holds only
  `light` or `dark`, lasts a year, and is removed when they choose
  **System**.
- A page for members asks its reader to sign in, and sets cookies for that
  on the address it's read at: one that lasts up to 15 minutes while they sign in,
  and one that holds their session for up to 30 days.

**This website** sets one only if you accept it (below), and
remembers your Light / Dark choice and your cookie choice in your browser
only.

### Counting visits to this website {#counting-visits}

If you accept cookies, this website counts which pages you read and how
fast they load, using an analytics service in the United States. It sets
one cookie with a random id, and the counts are kept for at most 30 days.
If you reject, or don't choose, nothing is counted.

<p data-cookie-settings hidden><strong>Your choice:</strong> <span data-cookie-choice>Not chosen yet</span>. <a href="#counting-visits" data-cookie-change>Change your cookie choice</a></p>

## Calendars {% include since.html v="0.33.0" %} {#calendars}

You can [connect a Google or Outlook calendar](/guide/calendar/) to see
each day's meetings in your daily notes. Nothing is connected until you
choose **Connect** in Settings → Calendars.

- **What Mahfouz reads.** Your list of calendars and the events on the
  calendars you tick: each event's title, time, location, description,
  video call link, organizer and attendees (their names, email addresses
  and replies). Mahfouz asks Google and Microsoft for read-only access
  (Google's `calendar.calendarlist.readonly` and `calendar.events.readonly`,
  Microsoft's `Calendars.Read`), plus your account's email address and ID
  to tell your connected accounts apart. It can't add, change or delete
  events.
- **What the server keeps.** For each connected account: its provider, its
  account ID and email address, the names and colors of its calendars and
  which ones you ticked, and the tokens that let Mahfouz read them,
  encrypted. It keeps them so your calendars show on every device where
  you're signed in to your Mahfouz account.
- **Events aren't stored.** Events are fetched from Google or Microsoft
  when a day's note asks for them, passed to your app, and kept in its
  memory for a few minutes. Mahfouz's server doesn't store them, and they
  aren't written into your vault.
- **What reaches your vault.** Only a [meeting
  note](/guide/calendar/#meeting-notes) you choose to make: the event's
  title, its start and end, its attendees by `@handle` or name (never by
  email), a link to the day's note, and whatever else your [meeting
  template](/guide/calendar/#the-meeting-template) uses. If the template
  uses the event's description, dial-in numbers and meeting PINs in it are
  written too. A meeting note is committed like any note, so collaborators
  on a synced vault can read it.
- **Where it never goes.** Calendar data is never sent to the AI agent, to
  external agents, to Datadog in error reports, timings or usage counts,
  or to anyone else, and it's never used for advertising or to train AI
  models. Mahfouz's logs record only whether a calendar request worked,
  never its contents.
- **Stopping.** **Disconnect** in Settings → Calendars deletes the
  account's tokens and its calendar list from the server. For Google,
  Mahfouz also revokes its access with Google. Microsoft has no way for
  Mahfouz to revoke it: to revoke it there too, remove Mahfouz from your
  Microsoft account's app permissions. You can also remove Mahfouz's
  access at any time from your Google or Microsoft account. Deleting your
  Mahfouz account deletes every calendar connection.

Mahfouz's use and transfer to any other app of information received from
Google APIs will adhere to the [Google API Services User Data
Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who else handles data

- **Cloudflare** hosts the web app, Mahfouz's server (`api.mahfouz.app` and
  `platform.mahfouz.app`), published pages and published forms
  (`f.mahfouz.co`).
- **Cloudflare Turnstile** checks that a person, not a bot, is filling in a
  [form](/guide/forms/). It runs in the visitor's browser and receives
  their IP address, under [Cloudflare's privacy
  policy](https://www.cloudflare.com/privacypolicy/).
- **Datadog** receives error reports, timings and usage counts from the
  apps and the server, under [Datadog's privacy
  policy](https://www.datadoghq.com/legal/privacy/).
- **GitHub** stores [vaults on Mahfouz](#vaults-on-mahfouz) for us, in
  private repositories: their notes, attachments and history. It also hosts
  this website, the app's downloads, feedback issues and, privately, our page
  reports, and signs you in. It handles data under
  [GitHub's privacy
  statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- **Google** and **Microsoft** supply the events of a calendar you
  [connect](#calendars), under [Google's privacy
  policy](https://policies.google.com/privacy) and [Microsoft's privacy
  statement](https://privacy.microsoft.com/privacystatement).
  {% include since.html v="0.33.0" %}
- **Stripe** processes payments for Pro and Max. It holds your email,
  billing address and card, and your invoices, under [Stripe's privacy
  policy](https://stripe.com/privacy). Mahfouz never sees your card number.
  Mahfouz gives Stripe your Mahfouz account ID as metadata on your customer
  and subscription, so a payment can be matched to your account, and sends
  it nothing else about you. Mahfouz keeps only what's listed under [Your
  plan](#what-mahfouzs-server-keeps).

The services you connect yourself, such as an AI provider or your Git
remote, handle what you send them under their own policies.

## Your choices and rights

You're in control of almost everything: sign out to delete your web
session, unpublish to delete a page, and delete a vault's folder, or [a
vault on Mahfouz](#vaults-on-mahfouz), to delete its notes. To delete what
Mahfouz's server keeps about you, delete your account in Settings → Account on the web ([how](/guide/account/#delete-your-account)).
That unpublishes your pages (their remaining records included), deletes
your forms' waiting responses and the files they keep, ends your
shares and agent connections, deletes your calendar connections, cancels your plan and deletes your Stripe
customer, and deletes your account and its ID. It also deletes your
[vaults on Mahfouz](#vaults-on-mahfouz), with their notes
and history, and removes the copies of your vaults in the browser you
delete it from. Some of what's listed under [Vaults on
Mahfouz](#vaults-on-mahfouz) remains for a time, or stays. Your GitHub
repositories and the folders on your computer aren't touched. Stripe keeps your invoices for as long as the law requires.
To ask what we hold about you, or to have the remaining record of
an unpublished page deleted, email
[privacy@influpert.com](mailto:privacy@influpert.com). Depending on where you
live, you may have the right to access, correct, delete or export your
personal data, and to complain to a data protection authority. We'll
answer within 30 days.

Mahfouz isn't meant for children under 13, and we don't knowingly collect
data from them.

## Changes to this policy

If what Mahfouz collects changes, we'll update this page and its
effective date before the change ships, and note it in the
[changelog](/changelog/).
