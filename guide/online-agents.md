---
layout: guide
title: "Agents on GitHub (online MCP)"
since: "0.13.0"
description: "Connect an agent to your GitHub repositories so it works with no Mahfouz window or tab open, and how that differs from connecting through the app."
permalink: /guide/online-agents/
---

{% include since.html v="0.13.0" %}

An [external agent](/guide/external-agents/) can reach your vaults in two
ways:

- **Through Mahfouz**: the desktop app's MCP server, or a Mahfouz tab on
  the web. The agent works on the vaults you have open, and Mahfouz has to
  be running while it does.
- **On GitHub**: the agent works on your GitHub repositories directly,
  with no Mahfouz window or tab open. Each repository runs in its own
  workspace on Mahfouz's servers, and every edit is committed as you and
  pushed before the agent hears back.

This page covers the second way. Both use the same connector URL; your
[plan](/guide/plan/) decides which one an agent connected on the web gets:
on Free it connects through Mahfouz, and on Pro and Max on GitHub.
{% include since.html v="0.23.0" %}

## Connect an agent

1. Add `https://api.mahfouz.app/mcp` to your agent as a custom connector:
   see [Set up your client](#set-up-your-client) for each client's steps.
2. The agent opens a Mahfouz page on platform.mahfouz.app. Sign in if
   asked, and check
   [where access goes](/guide/external-agents/#where-access-goes) under the
   agent's name. {% include since.html v="0.26.0" %}
3. Under **Repositories**, choose an access level for each repository the
   agent may use (see below), then click **Allow and continue to GitHub**.
4. GitHub may ask you to confirm. This is a second authorization, separate
   from the one you signed in with, so agents get their own access.

The list shows only repositories the Mahfouz GitHub App is installed on.
To add others, click **Install on more repositories**, choose them on
GitHub, and come back.

### Vaults on Mahfouz {% include since.html v="0.33.0" %} {#vaults-on-mahfouz}

Your [vaults on Mahfouz](/guide/vaults/#new-vault-on-mahfouz) are listed
too, by their names, marked **On Mahfouz** with the date you made them.
They work like repositories here: choose an access level for each.

You don't need GitHub for them. Sign in with **Continue with Google** or
**Continue with Microsoft**, and the page lists only your vaults on
Mahfouz, under **Vaults**. Choose a level for each, then click **Allow**:
there's no GitHub step. With no vault on Mahfouz yet, the page says so,
with **New vault on Mahfouz ↗**. To give the agent your GitHub
repositories as well, sign in with GitHub instead.

### Access levels

Each repository gets one of four levels. Every level includes the ones
before it.

- **None** {% include since.html v="0.19.0" %}: the agent can't see the repository. Every repository
  starts here, so nothing is shared until you choose it.
- **Read**: search and read notes, databases, tags and tasks.
- **Edit**: also create, change, move and delete notes, add database rows
  and tasks, and comment.
- **Publish**: also publish and unpublish notes as public pages at
  mahfouz.page, without asking you.

Read is enough for a public repository. If you set a public repository to
Edit or Publish beside a private one, Mahfouz warns you: an agent could
copy private notes into the public repository.

## Plan limits {% include since.html v="0.23.0" %} {#plan-limits}

Agents on GitHub come with the paid [plans](/guide/plan/): Pro reaches 2
repositories and Max 10. On Free, the approval page connects the agent
through Mahfouz instead, so it works while a Mahfouz tab is open (see
[Connect an agent on the web](/guide/external-agents/#connect-an-agent-on-the-web)),
and an agent connected on GitHub before is told:

> Agents working while Mahfouz is closed come with Pro and Max. Upgrade in
> Mahfouz Settings → Plan, or connect this app again to let it work while
> Mahfouz is open

The limit counts repositories, not agents: a repository two agents use
counts once.

- **Adding repositories past the limit** is refused. The approval page
  says "Your Mahfouz plan allows agents in 2 repositories while Mahfouz is
  closed. Keep to the repositories agents already reach, or upgrade in
  Mahfouz Settings → Plan." **Add repositories** in Settings says "Your
  plan includes 2 repositories for agents while Mahfouz is closed. Remove
  one first, or upgrade." Approving an agent again for repositories agents
  already reach always works.
- **Over the limit**, after you move to a lower plan or your plan ends, the
  repositories agents were given most recently pause. In Settings →
  Agents & apps {% include since.html v="0.35.0" %} each shows **Paused — over your plan's limit**, with
  **Upgrade**. An agent that calls one is told:

  > owahab/notes is paused: your Mahfouz plan allows agents in 2
  > repositories while Mahfouz is closed. Upgrade in Mahfouz Settings → Plan
  > to resume it

  `list_vaults` marks it paused. On the web, a Pro or Max agent is always
  connected on GitHub, so it can't reach a paused repository through an
  open Mahfouz tab either. An agent connected to the desktop app's own MCP
  server (see [External agents](/guide/external-agents/#connect-an-agent-in-the-desktop-app))
  still works on the vault while the app is open.

Nothing is deleted when a repository pauses: its access levels and working
copy stay, and upgrading resumes it where it left off.

Each plan also includes a number of [agent hours](/guide/plan/#agent-hours)
a month: 300 on Pro and 800 on Max {% include since.html v="0.29.0" %},
counted at the Small [size](#size). {% include since.html v="0.25.0" %}
Once they're used, agents on GitHub can't work on your repositories until
the 1st of the next month (UTC).

{% include since.html v="0.26.0" %} The server an agent works in keeps
running at least 10 minutes after the agent's last call, and longer while
the agent keeps calling a minute or more apart, up to 30 minutes ahead.
That time counts toward the hours, so each agent session uses at least 10
minutes. [How long the server runs](/guide/api/#keep-alive) has the rule.

### Size {% include since.html v="0.29.0" %} {#size}

The server an agent works in runs at one of three sizes. A bigger size has
more memory and uses agent hours faster:

| Size | Memory | Each hour uses |
|---|---|---|
| Small | 1 GiB | 1 agent hour |
| Medium | 4 GiB | 4 agent hours |
| Large | 6 GiB | 6 agent hours |

**Size** next to each repository in Settings → Agents & apps picks
it, on the web and in the desktop app {% include since.html v="0.35.0" %}.
Under it, Settings shows the size's memory, how fast it uses
hours, about how many of your hours are left this month at that size, and
who chose it.

- **Automatic**: until someone picks a size, a vault gets Small, or Medium
  when it's larger than Small handles well (more than 5,000 notes or
  100 MB). A new repository runs on Medium until its server has read the
  vault once. If Small runs out of memory, Mahfouz raises the repository to
  Medium for 7 days and says **Raised to Medium automatically: Small ran
  out of memory**.
- **Who can change it**: anyone with Edit on the repository, on Pro or Max.
  With Read, the size shows but can't be changed. It isn't offered on a
  [paused](#plan-limits) repository.
- **One size per repository**: every agent on the repository uses it,
  yours and your collaborators'. When you pick Medium or Large, Mahfouz
  asks first, because **you pay the extra hours for every agent here**:
  each account using the server pays its share of the time at the Small
  rate, and the rest goes to your hours. On an automatic size, everyone
  using the server pays at its full rate. If you lose access to the
  repository, your choice ends and the size is automatic again.
- **When it applies**: at the server's next start. A size can change once
  every 10 minutes, since each change restarts the server; Settings says
  when you can change it again. Within a minute of your own change you can
  undo it once.
- **If Small runs out of memory** on a size someone picked, Settings says
  **Small ran out of memory on this repository. Medium is recommended.**

Settings → Plan lists each repository's hours this month under **Agent
hours this month**, with the sizes they ran at.

## Set up your client {% include since.html v="0.22.0" %} {#set-up-your-client}

Settings → Agents & apps {% include since.html v="0.35.0" %} shows a card for each client Mahfouz
knows, each with its own **Connect** button. **Connect** opens the
client's section below and copies what you need: the connector URL, or the
command to run. On the web, VS Code's button reads **Open in VS Code**.
Every client uses the same URL, `https://api.mahfouz.app/mcp`, and signs
in through Mahfouz's approval page, so none of them needs a token. The
same URL also connects an agent [through a Mahfouz
tab](/guide/external-agents/#connect-an-agent-on-the-web): what you choose
on the approval page decides which.

Above the cards, **Connector URL** shows that address with a **Copy**
button, on the web and in the desktop app, for any client that takes a
remote MCP server. {% include since.html v="0.36.0" %}

### Claude and Claude Desktop {#claude}

Claude on the web and Claude Desktop share their connectors: add it once
and it's in both.

**Connect** on the Claude card opens claude.ai's **Add custom connector**
dialog with the name and URL already filled in. Otherwise:

1. In Claude, open Customize → Connectors, click **+ Add**, then **Add
   custom connector**.
2. Name it Mahfouz, paste `https://api.mahfouz.app/mcp` as its URL, and
   click **Continue**.
3. Keep the authentication Claude detects, sign in when it asks, and click
   **Add**. Approve the agent in Mahfouz when Claude opens its page.

On a Team or Enterprise plan, an Owner adds it first, under Organization
settings → Connectors; each member then clicks **Connect** next to it in
Customize → Connectors.

### ChatGPT {#chatgpt}

ChatGPT connects custom MCP servers on the web only, and full access,
editing included, needs a Business, Enterprise or Edu workspace. There an
admin or owner adds the server, or a member their admin allowed to. A Pro
account can connect it to read and search only.

1. In ChatGPT, open **Plugins**, click **+** and choose **Add custom MCP
   server**.
2. Name it Mahfouz, and under **Connection** paste
   `https://api.mahfouz.app/mcp`.
3. Choose **OAuth** for authentication.
4. Read the risk warning, tick **I understand and want to continue**, and
   click **Create as a plugin**.
5. Approve the agent in Mahfouz when ChatGPT opens its page.

Where ChatGPT still shows the older Apps settings, it's Settings → Apps →
**Create** instead (turn on **Developer mode** under Advanced settings
first, if it's there): enter the URL, choose OAuth, click **Scan Tools**,
approve the agent in Mahfouz, then click **Create**.

### Grok Bot {% include since.html v="0.36.0" %} {#grok-bot}

Grok Bot works from a cloud computer, so it connects through the connector
URL, even when you start from the Mahfouz desktop app. Add it in Grok Bot's
desktop app:

1. Open **Connect apps** from the sidebar and choose **Add a custom
   connector** at the bottom.
2. Enter Mahfouz as the **Name**, and choose **Remote HTTPS** as the
   **Type**.
3. Paste `https://api.mahfouz.app/mcp` as the **Server URL**. Leave **HTTP
   headers** and **Client ID** empty.
4. Choose **Add plugin**.
5. When Grok Bot asks you to **Authorize**, approve the agent on Mahfouz's
   page.

Connected apps belong to your Grok Bot account, so every Bot you run can
use Mahfouz. If your team admin's policy blocks the server, Grok Bot can't
save it. See xAI's guide to
[connecting an app](https://docs.grok.com/grok-bot/computer-and-apps.md).

### Claude Code {#claude-code}

Run this in a terminal:

```sh
claude mcp add --transport http mahfouz https://api.mahfouz.app/mcp
```

Then, in Claude Code, run `/mcp`, choose **mahfouz** and sign in: your
browser opens Mahfouz's approval page.

### Codex {#codex}

**Connect** copies this command; run it in a terminal:

```sh
codex mcp add mahfouz --url https://api.mahfouz.app/mcp && codex mcp login mahfouz
```

It adds the server, then signs in: `codex mcp login` opens your browser on
Mahfouz's approval page. If you added the server before, run
`codex mcp login mahfouz` alone. The server is saved in
`~/.codex/config.toml`, which the Codex IDE extension reads too.

### Cursor {#cursor}

Add Mahfouz to `~/.cursor/mcp.json`, for every project, or to
`.cursor/mcp.json` in one project:

```json
{
  "mcpServers": {
    "mahfouz": {
      "url": "https://api.mahfouz.app/mcp"
    }
  }
}
```

If the file already has servers, add the `mahfouz` entry to its
`mcpServers`. Then sign in to **mahfouz** in Cursor's MCP settings and
approve the agent in Mahfouz.

### VS Code {#vscode}

On the web, **Open in VS Code** on the VS Code card hands Mahfouz to VS
Code: confirm adding the server there. Or run this in a terminal to add
Mahfouz to your VS Code user profile:

```sh
code --add-mcp '{"name":"mahfouz","type":"http","url":"https://api.mahfouz.app/mcp"}'
```

Or run **MCP: Add Server** from the Command Palette, choose **HTTP**, and
paste `https://api.mahfouz.app/mcp`. VS Code asks you to sign in the first
time it starts the server: approve the agent in Mahfouz. Mahfouz's tools
then show up in Copilot Chat's agent mode.

### Other clients {#other-clients}

Any client that supports remote MCP servers over **Streamable HTTP** with
**OAuth** can connect. Give it `https://api.mahfouz.app/mcp` as the
server URL, and leave the client ID, secret and headers empty: the client
registers itself and opens Mahfouz's approval page. A client that can
only start local (stdio) servers needs the desktop app instead: see
[Other clients](/guide/external-agents/#other-clients) on the desktop.

## Manage a connected agent

An agent connected this way appears in Settings → Agents & apps
marked **Works on GitHub**, with its repositories listed under it. In the
desktop app it's under **Online**, with the same controls as on the web
{% include since.html v="0.35.0" %}.

{% include since.html v="0.33.0" %} A vault on Mahfouz is listed by its
name, marked **On Mahfouz**, and an agent that reaches only such vaults is
marked **Works on Mahfouz**. Signed in with Google or Microsoft, you add
vaults with **Add vaults**, from your vaults on Mahfouz.

- **Change a level**: pick another level next to the repository. It saves
  at once. If you approved the agent to read only, connect it again to let
  it edit.
- **Add repositories**: click **Add repositories** and tick the ones you
  want. A private repository starts at Edit and a public one at Read.
- **Remove a repository**: set it to **None** {% include since.html v="0.19.0" %}. Mahfouz deletes the
  working copy it keeps for this agent. To remove the last repository,
  revoke the agent instead.
- **Revoke** cuts the agent off from every repository. To use it again,
  connect it again and approve it.

### Pages it published

**Pages this client published** lists the last 20 pages the agent
published or updated, each with **Unpublish**. Unpublishing takes the page
offline; the note keeps its text.

Turning Publish off for a repository, or revoking the agent, never takes
its pages down. They stay online until you unpublish them here or in
Settings → Published, and pages set to keep updated stop updating.

## What the agent can do

The tools an agent sees depend on the highest level you gave it.

| Level | Tools |
|---|---|
| Read | `list_vaults`, `search_notes`, `read_note`, `list_notes`, `list_tags`, `query_database`, `list_tasks` |
| Edit | `create_note`, `update_note_body`, `replace_in_note`, `delete_note`, `move_note`, `set_attributes`, `delete_attribute`, `add_comment`, `create_database`, `turn_into_database`, `add_database_row`, `add_task`, `complete_task` |
| Publish | `publish_note`, `unpublish_note` |

`read_note`, and `create_note` once the note is created, also answer with
the note's [permalink](/guide/permalinks/) {% include since.html v="0.16.0" %}.

`publish_note` publishes one note, never its children, as an **Unlisted**
page. It refuses a note that is already published; that page updates
through Keep updated or the note's menu.

## How it differs from connecting through Mahfouz

| | Through Mahfouz | On GitHub |
|---|---|---|
| Approvals | [Ask before changes](/guide/external-agents/#ask-before-changes) {% include since.html v="0.19.0" %}, proposals and **Recently applied** with Undo | None: edits apply and push at once. Undo them from [history](/guide/history/) or the Trash |
| Access | [Access levels](/guide/external-agents/#access-levels) per vault {% include since.html v="0.17.0" %} | [Access levels](#access-levels) per repository |
| Publishing | At the Publish level, follows the client's **Ask before changes**, then publishes at once {% include since.html v="0.17.0" %} | Publishes at once, at the Publish level |
| Vaults | Every vault you allow, including ones with no GitHub remote, on any branch | Only the repositories you chose, on their default branch |
| Freshness | Sees edits you haven't committed or pushed | Sees GitHub's copy, which lags until Mahfouz pushes |
| Disk-only notes | Visible | Not visible |
| git-crypt vaults | Work once unlocked | Refused |
| Git LFS notes | Readable | A placeholder the agent can't change |
| Diagrams in published pages | Drawn by plugins | Published as code |
| [Suggesting](/guide/track-changes/) | The note's `track_changes`, or this device's override | The note's `track_changes` only |
| Speed | Instant | The first call after a pause takes a few seconds, and calls to one repository run one at a time |

A repository with more than 10,000 notes is too large for agents on
GitHub.

## Messages your agent may pass on

- **Indexing … retry in about 10 s**: the repository's workspace is
  starting. The agent retries on its own; nothing to do.
- **… is busy; retry shortly**: another call to the same repository is
  running. The agent retries.
- **The note changed on GitHub; read it again and retry**: someone pushed
  a change to the note while the agent was editing it. The agent reads the
  new version and makes its edit again.
- **The page was taken down because the note's change couldn't be saved;
  retry**: the page went up, but recording it in the note didn't reach
  GitHub, so Mahfouz took the page down again. Ask the agent to publish
  again.
- **… isn't allowed for this connection; add it in Settings → Agents
  & apps**: the agent asked for a repository you didn't choose. Add it if
  you want it to have access.

## Integrations {#integrations}

Apps that sync with your repositories through the
[Mahfouz API](/guide/api/) are listed under **Integrations**, at the bottom
of Settings → Agents & apps. They can read and edit notes, but can't
publish pages.

Each app is a card {% include since.html v="0.36.0" %} with its logo, or a plug when Mahfouz has
none, and its name, how many repositories or vaults it reaches, at which
access levels, and when it last used them. A card also says when a
repository is [paused](#plan-limits).

- **Settings** opens the app's own page {% include since.html v="0.36.0" %}, with an access level for
  each repository (**None**, **Read** or **Edit**), its [size](#size) on Pro
  and Max, and **Add repositories**. The arrow at the top takes you back to
  Agents & apps.
- **Revoke**, on the card or on its page, disconnects the app.

Mahfouz takes an app's logo when you approve the app, so one connected
earlier shows the plug until you connect it again.

## Privacy and what Mahfouz keeps

- **A working copy per repository**: a clone of the repository and an
  index of its notes, encrypted at rest, kept while an agent can use it.
- **Paused workspaces**: snapshots that may stay for up to 30 days after
  their last use, and can't be removed sooner.
- **When it's deleted**: when you revoke the last agent with access to the
  repository, remove the repository from it, or Mahfouz loses access to it
  on GitHub.
- **No token reaches the workspace.** The workspace has no internet access
  of its own; Mahfouz adds your GitHub authorization to each push from
  outside it, for that call only.

For everywhere your notes can go, see [Privacy](/privacy/).
