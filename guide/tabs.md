---
layout: guide
title: "Tabs"
since: "0.2.0"
description: "Opening, switching, arranging, pinning and closing tabs."
permalink: /guide/tabs/
---

Notes open in a browser-style tab strip: click a tab to switch, click its
`×` (or middle-click) to close, right-click for a context menu.
<kbd>Cmd/Ctrl</kbd>+click (or middle-click) a Sidebar row to open it in a new tab
without switching away from your current one. History revisions and
Present-as-tab both open as their own read-only/embedded tabs alongside
your regular notes.

On a phone there's no tab strip. Your open tabs are listed at the top of
[Home](/guide/web/#phone-home), where you can switch to one, close it, or
press and hold it for its menu. {% include since.html v="0.17.0" %}

## Arrange tabs

Drag a tab left or right to move it. A line shows where it'll land when
you let go; press <kbd>Esc</kbd> to cancel. Pinned tabs and the other tabs
are arranged separately: a tab moves only among tabs of its own kind. To
move a tab into the pinned group, pin it.

The window still moves when you drag the empty part of the tab strip.

## Pin tabs

Pin a note to keep its tab open: right-click its tab or its Sidebar row and
choose **Pin**, or press <kbd>Cmd/Ctrl</kbd><kbd>D</kbd>. The note also moves
to the [top of its list in the Sidebar](/guide/notes/). {% include since.html v="0.34.0" %}
A tab that isn't a note, such as Tasks or Search, has **Pin tab**, which only
keeps the tab open. A pinned tab:

- Shows only its icon, with its title when you hover over it.
- Stays at the start of the tab strip, before the other tabs.
- Has no close button, and can't be closed until you unpin it: **Close**
  is unavailable in its menu, and the Close tab shortcut and middle-click
  leave it open.
- Stays open when you choose **Close others** or **Close all**.
- Keeps the note it shows. A note you open while a pinned tab is active
  opens in a new tab beside it.

To unpin, right-click the tab and choose **Unpin** (**Unpin tab** for a tab
that isn't a note). It moves to the start of the unpinned tabs.

With several vaults, you see the pinned tabs of the vault you're in. When you
go to a note in another vault, its pinned notes open and the ones of the vault
you left close, until you go back. {% include since.html v="0.34.0" %}

Drag a pinned tab to reorder your pins; the Sidebar follows the same order.
{% include since.html v="0.34.0" %}

Pins and the order of your tabs are saved on this device only. They
aren't part of the vault, so collaborators don't see them.
