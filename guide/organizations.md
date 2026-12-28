---
layout: guide
title: "Organizations"
since: "0.33.0"
description: "Bring a team into Mahfouz: invite members by email, connect your vaults, give each member Read, Edit or Publish, and let people without GitHub edit on the web."
permalink: /guide/organizations/
---

{% include since.html v="0.33.0" %}

A Mahfouz organization brings a team into your vaults, whether or not its
members have a GitHub account. Its admins invite people by email, connect
the organization's vaults, and give each member **Read**, **Edit** or
**Publish** on each vault. Members open those vaults on the web, edit them,
and read the vaults' [members-only pages](/guide/publishing/#members).

A Mahfouz organization isn't a GitHub organization. Your repositories stay
where they are on GitHub, and the people GitHub already lets in keep their
access. The organization adds people on top of that.

Everything about an organization is in **Settings → Organization**.

## Create an organization

1. Open **Settings → Organization**.
2. Under **Create an organization**, type its name and click **Create**.

You're its admin. Invite people once it's made. A name can't look like a
link or an email address.

An account can be an admin of up to 5 organizations and belong to up to
20.

## Invite members

On **Settings → Organization → Members**, click **Invite member**:

1. Type the person's **Email**.
2. Choose a **Role**: **Member** or **Admin** (see [Roles](#roles)).
3. Choose what they get on each of the organization's vaults: **No
   access**, **Read**, **Edit** or **Publish** (see
   [Give members access](#give-members-access)).
4. Click **Send invite**.

Mahfouz emails them a link. They open it, sign in with **Google**,
**Microsoft** or **GitHub** (see [Signing in](/guide/account/#signing-in)),
and click **Join** on the card that asks **Join &lt;organization&gt;?**.

**The account has to use the invited address.** Mahfouz checks that the
account they sign in with has that email, verified by Google, Microsoft or
GitHub. If it doesn't, the card asks them to sign in with the account that
uses the address the invite was sent to. A forwarded link doesn't let anyone
else in.

An invite link works once, for 14 days. Until it's accepted, the member
shows **Invited** in the list, and their menu offers **Resend invite** and
**Cancel invite…**. Cancelling it stops the link working.

An organization can send up to 50 invites a day, and you can send up to 100
a day across all your organizations. An organization holds up to 500
members and pending invites.

## Roles

- **Admins** invite and remove members, give access to vaults, connect and
  disconnect vaults, manage seats and billing, and rename or delete the
  organization.
- **Members** open the vaults they've been given access to, and see who
  else is in the organization.

Members see each other's names and emails. Only admins see pending
invites.

To change someone's role, open their menu in the members list and choose
**Make admin** or **Make member**. An organization always keeps at least
one admin: the last admin can't be made a member, be removed or leave while
others have joined.

## Free up to 3 members {#free}

An organization with up to 3 members is free, with every organization
feature. Members who have joined and invites that haven't expired both
count, and so do admins.

## Seats and billing {#seats}

For a 4th member, the organization needs a plan. It's billed per seat, and
a plan starts at 4 seats. Every member takes a seat, admins included. The
people GitHub lets read or push to a vault's repository don't take one.

The members page shows how many seats are used, such as **3 of 3 seats**.
To add seats:

1. Click **Manage seats**.
2. Choose the number of seats, and **Monthly** or **Yearly**.
3. Click **Continue to checkout**, and pay in Stripe.

With a plan, **Manage seats** opens Stripe's billing portal instead, where
you change the number of seats (from 4 to 500), change your card or cancel.
Mahfouz reads the new seats when you come back. [Pricing](/pricing/) lists
the price of a seat.

The organization's plan is its own, apart from its admins' own
[plans](/guide/plan/), and it's billed to the organization.

{% include since.html v="0.35.0" %} With a plan, the organization's vaults share 5,000 published pages, and
each person can publish or update 1,000 of them in an hour. Neither counts
toward anyone's own plan. When the 5,000 are used, unpublish one to publish
another.

**When the seats are full**, invites are refused until a member leaves or
you add seats. Lowering the seats below the number of members, or a plan
that ends with more than 3 members, removes no one: invites are refused,
and the organization's features stop until there's room or a plan again.
While they're stopped, members get in only through GitHub (see
[Who can open a vault](#who-can-open-a-vault)), and new
[members-only pages](/guide/publishing/#members) can't be made.

## Connect a vault

An organization's vaults are GitHub repositories that an admin connects.
On **Settings → Organization → Vaults**, click **Connect a vault**. The
list shows the repositories you can push to:

- **Ready**: pick it and click **Connect**.
- **Mahfouz app not installed**: click **Install**, add the repository to
  the Mahfouz app on GitHub, and come back. Mahfouz reaches the repository
  through its app, so members without GitHub can open it.
- **Already connected**, or **In another organization**: a repository
  belongs to one organization at a time.

Connecting needs push access to the repository on GitHub, and gives no one
access yet: give members access afterwards. An organization can connect up
to 100 vaults.

To remove a vault from the organization, open its menu and choose
**Disconnect…**. Members lose the access they had through the
organization. The repository on GitHub isn't changed.

### What each status means {#vault-status}

Mahfouz checks each vault every day, and again when something fails.
**Re-check**, in the vault's menu, checks it now.

- **Connected**: members can open it. A repository renamed on GitHub stays
  connected under its new name, and the list says what it was renamed from.
- **Mahfouz app removed**: the Mahfouz app no longer has access to the
  repository. Click **Reinstall** to add it to the app again.
- **Moved on GitHub**: the repository moved to an owner the Mahfouz app
  isn't installed on. Members can't open it through the organization.
- **Deleted on GitHub**: GitHub no longer has the repository.
- **Needs attention**: the admin who connected it can no longer push to
  it, or left the organization or became a member. **Edit** and
  **Publish** can't be given until an admin with push access connects it
  again.

## Give members access {#give-members-access}

Open a vault on **Settings → Organization → Vaults** to see who can reach
it. Under **Organization members**, click **Give access**, or change a
member's access:

- **Read**: open the vault and read its members-only pages.
- **Edit**: also change notes. A member without GitHub's edits are
  committed by Mahfouz in their name (see
  [Editing without GitHub](#editing-without-github)).
- **Publish**: also publish and unpublish the vault's pages, and make and
  manage its [sites](/guide/custom-domains/#who-can-make-a-site) {% include since.html v="0.35.0" %}.

Giving **Edit** or **Publish** needs your own push access to the
repository on GitHub. **Read** needs nothing more.

**Also on GitHub** counts the people GitHub lets read the repository.
They can read its members-only pages and edit it with their GitHub access.
Manage them on GitHub with **Open on GitHub**.

### Who can open a vault

- **A member with a GitHub account** gets their GitHub access, raised to
  their organization access when GitHub lets them at least read the
  repository. Removing someone on GitHub takes effect, and organization
  access never overrides it. If their account has GitHub but they signed
  in with Google or Microsoft, Mahfouz asks them to sign in with GitHub.
- **A member without GitHub** gets their organization access alone, while
  the vault is **Connected** and the organization is free or has a plan.

Access that ends can take up to a minute to stop working everywhere.

## Editing without GitHub {#editing-without-github}

Members who signed in with Google or Microsoft work in
[Mahfouz on the web](/guide/web/). In
[Choose a vault](/guide/vaults/#choosing-a-vault), click **GitHub
repository**: the organization's vaults you have access to are listed
under **Your organization's vaults**, with no GitHub sign-in. The browser
keeps its own copy of the vault and syncs it through Mahfouz, as for any
[GitHub vault on the web](/guide/web-github/).

- **Read** opens the vault read-only.
- **Edit** and **Publish** let you change notes. Mahfouz commits and
  pushes your changes as usual (see [Commits on the web](/guide/web-commits/)).

**How your commits are signed.** Each commit's author is your name, with
an address at `members.mahfouz.app` that stands for you in the
organization, and a `Mahfouz-Member` line at the end of its message. Your
real email and your account never go into the repository's history, and
the `members.mahfouz.app` address can't receive mail.

**History is safe.** A member can't overwrite what's already on GitHub. If
someone pushed first, Mahfouz pulls their changes and pushes again, as it
does for anyone. Changes to the repository's GitHub Actions workflows
(`.github/workflows/`) are refused, with a message saying so.

**What still needs GitHub, for now:**

- **The desktop app.** It signs in with Google or Microsoft too
  {% include since.html v="0.33.0" %}, but opens an organization's vaults
  only with GitHub, so members without GitHub use the web.
- **[External agents](/guide/external-agents/) and
  [agents on GitHub](/guide/online-agents/).** An agent can't reach an
  organization's vaults for a member without GitHub; it says so.

## Leave or delete an organization

**Leave or delete organization**, at the bottom of **Settings →
Organization**:

- **Leave organization**: you lose access to its vaults. An admin can
  invite you again. If you're its only admin, make someone else an admin
  first.
- **Delete organization**: only once no one else has joined, so remove the
  other members first. The organization and its pending invites are
  deleted, and this can't be undone. Cancel its plan in **Manage seats**
  first: an organization with a plan that still renews can't be deleted.

Neither changes the vaults: they're GitHub repositories, and stay as they
are. Deleting your [Mahfouz account](/guide/account/#delete-your-account)
takes you out of every organization, and is refused while you're the last
admin of one that others have joined.

## How it's stored

Nothing about an organization is in your vaults. Its name, members,
invites, connected vaults, access and billing live on Mahfouz's server,
like your [account](/guide/account/). Your notes stay in the GitHub
repositories. The only trace an organization leaves in a vault is the
author and `Mahfouz-Member` line of commits made by members without
GitHub.
