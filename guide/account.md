---
layout: guide
title: "Your Mahfouz account"
since: "0.23.0"
description: "See who's signed in, copy your account ID for support, sign out everywhere, and delete your account from Settings → Account."
permalink: /guide/account/
---

{% include since.html v="0.23.0" %}

You sign in to Mahfouz [with GitHub](/guide/github/), or with Google or
Microsoft {% include since.html v="0.33.0" %}, and Mahfouz keeps a
Mahfouz account for you: what you publish, share, connect to agents and
pay for belongs to it. **Settings → Account** shows
that account.

## Signing in {% include since.html v="0.33.0" %} {#signing-in}

On the web, **Sign in** (in the account menu, or in Choose a vault while
you're signed out) opens Mahfouz's sign-in page, with **Continue with
Google**, **Continue with Microsoft** and **Continue with GitHub**. Pick
one, and you land back where you were. The first time, continuing creates
your Mahfouz account. You stay signed in on that browser for up to 30
days. If a provider's sign-in is cancelled or doesn't finish, the page says
so.

Which one to pick:

- **GitHub** opens your GitHub repositories as vaults, and lets you
  [publish](/guide/publishing/) from them and connect
  [agents](/guide/external-agents/) to them.
- **Google** or **Microsoft** is enough to keep
  [vaults on Mahfouz](/guide/vaults/#new-vault-on-mahfouz) {% include since.html v="0.33.0" %},
  join an [organization](/guide/organizations/), open the vaults it gives
  you and read its [members-only pages](/guide/publishing/#members).
  Signed in this way, what needs GitHub says so.

### On the desktop app {% include since.html v="0.33.0" %} {#signing-in-on-the-desktop-app}

In the desktop app, the account menu's **Sign in** offers the same three:

- **Continue with Google** or **Continue with Microsoft** opens your
  browser at Mahfouz's sign-in page. Finish signing in there, then come
  back to the app: it says **Finish signing in in your browser** until you
  do, and **Cancel** stops waiting. Your sign-in is kept in your system's
  keychain and lasts 30 days, after which the app asks you to sign in again.
- **Continue with GitHub** signs in with a code, as before (see
  [Signing in to GitHub](/guide/github/)).

Signed in with Google or Microsoft, **Link GitHub…** in the account menu
adds GitHub to your account, with the same code, so the app can open your
GitHub repositories too. A GitHub account already linked to another Mahfouz
account can't be linked. **Sign out** ends this app's sign-in on Mahfouz's
side too.

Sign in with the account your organization invited: an
[invite](/guide/organizations/#invite-members) works only for an account
that uses the address it was sent to. Mahfouz never joins two ways of
signing in because their emails match; to use more than one, link them
(below).

## Sign-in methods {% include since.html v="0.33.0" %} {#sign-in-methods}

On the web, **Sign-in methods** in Settings → Account lists Google,
Microsoft and GitHub, each **Linked** (with its email or GitHub login) or
**Not linked**:

- **Link** signs in with that provider and adds it to your account, so you
  can sign in either way. This is also how an account made with Google or
  Microsoft adds GitHub later. An account has at most one of each kind, and
  a Google, Microsoft or GitHub account already linked to another Mahfouz
  account can't be linked to yours.
- **Unlink** removes one. You can't unlink the only way you sign in, or the
  one you signed in with this time: sign in another way first. Unlinking
  signs you out of the other browsers that signed in with it. Unlinking
  GitHub also disconnects the [agents](/guide/external-agents/) you
  connected through the web and revokes Mahfouz's GitHub authorization, as
  [Sign out everywhere](#sign-out-everywhere) does; this browser stays
  signed in.

## Who's signed in

The top of the page shows your name, your GitHub login and how you're
signed in: **Signed in with GitHub**, or what needs you, such as an
expired sign-in or an organization owner's approval. Signed out, the page
offers **Sign in with GitHub**.

## Your account ID

**Account ID** is your account's own identifier, such as
`01a1a718-8bbf-7e4e-a71f-694847a4ad5c`. Click **Copy** and include it when
you write to support: it lets us find your account without your email or
GitHub login.

The ID isn't secret, but it isn't random either: its first part encodes
the date and time your account was created. Share it only where you'd
share that.

The desktop app shows the ID once it has reached Mahfouz's server; offline,
before it has, the page says it can't show it yet.

## Sign out everywhere

**Sign out** in the account menu signs out of this browser or this
computer only. On the web, it also [removes your vaults from the
browser](/guide/web-github/#signing-out) {% include since.html v="0.35.0" %}.
To sign out everywhere:

- **On the web**, click **Sign out everywhere** in Settings → Account.
  Mahfouz asks first, then ends every browser session, revokes Mahfouz's
  GitHub authorization (which signs the desktop app out too), and
  disconnects [external agents](/guide/external-agents/) connected through
  the web. If it can't confirm that every session ended and that GitHub
  revoked it, it says **Signed out of this browser only**: the desktop app
  and other browsers may still be signed in. Click **Open GitHub settings**
  on that notice and revoke Mahfouz to be sure.
  {% include since.html v="0.35.0" %} It also syncs your vaults and removes
  them from this browser. Your other browsers [hide
  theirs](/guide/web-github/#when-your-session-ends) until you sign in there
  again.
- **In the desktop app**, the same row is **Revoke Mahfouz on GitHub**. It
  opens GitHub's authorized apps page, where revoking Mahfouz signs this
  computer out. Web sessions end from **Sign out everywhere** on the web.

Sign out everywhere ends sessions; it doesn't delete your account, your
[plan](/guide/plan/) or anything you've published. To do that, [delete
your account](#delete-your-account).

## Delete your account {% include since.html v="0.25.0" %} {#delete-your-account}

**Delete account** in Settings → Account deletes your Mahfouz account. It
can't be undone.

- **On the web**, click **Delete account…**. Mahfouz lists what goes, then
  asks you to sign in again if your last sign-in was more than ten minutes
  ago. Back from signing in, the dialog opens again. Type what it asks for,
  then click **Delete account**:
  - signed in with GitHub, your GitHub login;
  - signed in with Google or Microsoft, the verified email of the account
    you signed in with {% include since.html v="0.33.0" %}.
- **In the desktop app**, click **Delete on the web**. It opens Mahfouz on
  the web at Settings → Account, where you confirm it.

Deleting your account:

- unpublishes every page you published, and removes your
  [sites](/guide/custom-domains/#remove-a-site) {% include since.html v="0.35.0" %} and unlinks your
  custom domains;
- ends the notes you shared, and removes you from notes shared with you;
- cancels your [plan](/guide/plan/) at once, with no refund for the time
  left, and deletes your billing details at Stripe;
- disconnects your [external agents](/guide/external-agents/) and signs
  you out of every browser and the desktop app, revoking Mahfouz's GitHub
  authorization;
- takes you out of every [organization](/guide/organizations/) you
  belong to, deleting one no one else has joined
  {% include since.html v="0.33.0" %}. While you're the last admin of an
  organization others have joined, the dialog says so and nothing is
  deleted: make someone else an admin first;
- deletes your [vaults on Mahfouz](/guide/vaults/#new-vault-on-mahfouz)
  at once, with their notes and history {% include since.html v="0.33.0" %}.
  The dialog counts them. Their folders on the desktop app are kept;
- removes the vaults open in the browser you delete it from
  {% include since.html v="0.35.0" %}. The dialog syncs them first and warns
  about what isn't on GitHub; **Sync again** tries once more. Another browser
  where you were signed in hides its vaults, and they can then [only be
  removed](/guide/web-github/#after-deleting-your-account);
- deletes your account and its ID.

Your own folders and GitHub repositories aren't touched. Stripe keeps your invoices for as long as the law requires.
If you sign in again later, Mahfouz makes you a new, empty account.

If something fails partway, the dialog says some of it may already be
gone. Click **Try again** to finish.

## Workflow email {% include since.html v="0.32.0" %} {#workflow-email}

**Workflow email** in Settings → Account lists the addresses your
[workflows](/guide/workflows/) may email, each confirmed by a link Mahfouz
sends it, and the workflows you've turned on in every vault. See
[Workflow email addresses](/guide/workflows/#workflow-email-addresses).
Sign out everywhere turns those workflows off.

## Coming soon

Device sessions (a list of where you're signed in, each with its own sign
out) are coming.
