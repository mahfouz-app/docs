---
layout: guide
title: "Calendars & meeting notes"
since: "0.33.0"
description: "Connect Google Calendar or Outlook to see each day's meetings in its daily note, and make a meeting note for any of them from your vault's template."
permalink: /guide/calendar/
---

Connect a Google or Outlook calendar, and each day's note shows that day's
meetings above its [tasks](/guide/daily-notes/#the-tasks-block). From any
meeting, one click makes a **meeting note**: a note filled in from your
vault's meeting template, with the meeting's time, attendees and a link
back to the day. {% include since.html v="0.33.0" %}

Your events are read from your calendar each time you look and never saved
in the vault. Only a meeting note you make goes into the vault.

## Connect a calendar {% include since.html v="0.33.0" %} {#connect-a-calendar}

You need to be signed in to your [Mahfouz account](/guide/account/).

1. Open **Settings → Calendars**.
2. Choose **Connect Google Calendar** or **Connect Outlook Calendar**.
3. Your browser opens the provider's sign-in page. Sign in and allow
   Mahfouz to read your calendars.
4. Back in Mahfouz, the account shows as a card with its calendars.

Connecting works the same in the desktop app and on the web. The
connection belongs to your Mahfouz account, not to one computer: connect
once, and your calendars show on every device where you're signed in to
the same account. Mahfouz keeps the connection encrypted on its servers:
see [Privacy](#privacy).

You can connect up to 5 accounts, such as a work Outlook and a personal
Google account.

A work or school Microsoft account may need your organization's IT admin
to approve Mahfouz before you can connect it. If so, Settings → Calendars
says so; ask your admin to allow the app.

### Choose which calendars show {#choose-calendars}

Each account's card lists its calendars. Only your main calendar is ticked
at first. Tick the calendars whose events you want in your daily notes, and
untick the rest.

### Disconnect {#disconnect}

Choose **Disconnect** on an account's card. Mahfouz deletes its connection,
and that account's events stop showing. Meeting notes you already made
stay in your vault.

If an account shows **Sign in again**, its access expired or was removed at
the provider; if it shows **Connect again**, calendar access wasn't granted.
Either button takes you back through the provider to see its events.

## Events in the day's note {% include since.html v="0.33.0" %} {#events-in-the-days-note}

A day's note in the [Daily notes](/guide/daily-notes/) database shows that
day's events at the top of its Tasks section, in Preview:

- **All-day events** come first.
- **Timed events** follow, in order. Past events are dimmed, and the one
  happening now is marked **NOW**.
- **Join** opens a meeting's video call, when it has one.
- **Attendees** show under each meeting. Someone in your
  [People](/guide/people/) database shows as their `@handle`.
- **Meeting note** makes a meeting note for the event. Once it exists, the
  button reads **Open note**: see [Meeting notes](#meeting-notes).
- **Refresh** reads your calendars again. Events also refresh when you come
  back to the app.
- **Calendars** opens Settings → Calendars.

Events come from the calendars you connected, so on a vault you share,
each collaborator sees their own calendars in the same day's note, and
never yours.

Events are only shown, never written into the note. They don't appear in
[published pages](/guide/publishing/), exports or a
[shared note](/guide/sharing/), which replace or keep the tasks block
without events (see [When a note leaves the
app](/guide/daily-notes/#when-a-note-leaves-the-app)).

## Meeting notes {% include since.html v="0.33.0" %} {#meeting-notes}

Choose **Meeting note** on an event to make a note for it. The note is a
row of the vault's **Meetings** database, which Mahfouz creates the first
time, at `Meetings/Meetings.md`. The database has two views: a **Table**
with the newest meeting first, and a **Calendar**. It's never
[published](/guide/publishing/), and neither are its notes.

A meeting note's title is the event's title, and its text comes from the
vault's [meeting template](#the-meeting-template). It has these attributes:

| Attribute | What it holds |
|---|---|
| Start | When the meeting starts |
| End | When it ends |
| Attendees | Who's invited, as a list |
| Day | A link to the day's note you made it from |

Attendees who match someone in [People](/guide/people/) by email are
written as their `@handle`. Everyone else is written by name. An
attendee's email address is never written into the note.

After you make one, a notice offers:

- **Undo**, which deletes the meeting note.
- **Add to People…**, which adds attendees who aren't in People yet, one
  at a time, through the Add person dialog.

The event's button then reads **Open note**, and opens that note.

### Your collaborators can read it {#collaborators-can-read-it}

A meeting note is an ordinary note: it's committed like any other, and in
a vault that syncs with a remote, every collaborator on the repository can
read it, now and in its history. The first time you make a meeting note
in such a vault, Mahfouz asks before it writes one.

## The meeting template {% include since.html v="0.33.0" %} {#the-meeting-template}

Every meeting note in a vault starts from the vault's **Meeting**
[note template](/guide/templates/), `.config/templates/meeting.md`. If
the vault doesn't have one yet, Mahfouz adds the built-in Meeting starter
the first time you make a meeting note. To change it, open **Settings →
Calendars** and choose **Edit template**, or edit it in Vault Settings →
**Templates**. The Meetings database's **New row** uses the same template.

The note's title is always the event's, and the attributes above (Start,
End, Attendees, Day) win over the template's own. Besides the vault's
[fields](/guide/fields/), the template can use these, filled in from the
event:

| Field | Becomes |
|---|---|
| `{title}` | The event's title |
| `{date}` | Its date, as `YYYY-MM-DD` |
| `{time}` | Its start time, or "All day" |
| `{end}` | Its end time |
| `{attendees}` | Who's invited, as `@handle` or by name, never by email |
| `{location}` | Its location |
| `{link}` | Its video call link, else a link to the event |
| `{description}` | The event's description |

A date field such as `{today}` or `{date:dddd D MMMM}` gives the
meeting's date rather than today's. Where a vault field has the same name
as one of the fields above, the event's value wins.

Text from the event is written as plain text: links, tags, mentions and
formatting in it don't become live in your note.

An event's description can hold dial-in numbers and meeting PINs. If your
template uses `{description}`, they're written into the note, and
collaborators on the vault can read them. The built-in Meeting template
doesn't use it.

## Privacy {% include since.html v="0.33.0" %} {#privacy}

- Mahfouz asks only to read your calendars and events. It can't change or
  add events.
- Your calendar connection is kept on Mahfouz's servers, encrypted, so
  every device you sign in on can use it. Events are fetched when you open
  a day's note or refresh, and aren't stored.
- Calendar data is never sent to the AI agent, to
  [external agents](/guide/external-agents/), or in
  [usage counts and error reports](/guide/telemetry/).
- **Disconnect** deletes the connection. For Google, it also revokes
  Mahfouz's access. For Microsoft, remove Mahfouz from your Microsoft
  account's app permissions to revoke it there too.
- [Deleting your account](/guide/account/#delete-your-account) deletes
  every calendar connection.

See [Calendars](/privacy/#calendars) in the privacy policy for the full
details.
