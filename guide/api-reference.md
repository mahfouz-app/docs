---
layout: guide
title: "API reference (v2)"
since: "0.33.0"
description: "Every operation of the Mahfouz API under /v2, built from its OpenAPI document: paths, parameters, responses, and the apps' own operations."
permalink: /guide/api-reference/
---

{% include since.html v="0.33.0" %}

This page lists every operation of the Mahfouz API at
`https://api.mahfouz.app/v2/`. It's built from the API's OpenAPI 3.1 document,
[`https://api.mahfouz.app/v2/openapi.json`](https://api.mahfouz.app/v2/openapi.json),
each time the site is published, so it follows what the API serves. For how to
connect, page through rows and handle errors, read the
[REST API guide](/guide/api/).

{% assign doc = site.data.openapi_v2 %}
{% if doc and doc.paths %}

## Operations for integrations {#operations}

These operations are stable: a change that removes or requires something
goes to a new version, never into `/v2`. They take an OAuth access token
(see [Connect an app](/guide/api/#connect)), except where an operation says it
needs none.

{% for entry in doc.paths %}{% assign path = entry[0] %}{% for m in entry[1] %}{% assign op = m[1] %}{% if op.responses and op["x-mahfouz-documented"] != false %}
<section class="api-op" id="{{ op.operationId | slugify }}" markdown="1">

### <code>{{ m[0] | upcase }} {{ path }}</code>

{{ op.summary | markdownify }}
{% if op.description %}{{ op.description | markdownify }}{% endif %}
{% if op.security and op.security.first.size == 0 %}<p><strong>Credential:</strong> none.</p>{% endif %}

{% if op.parameters %}
<table>
  <thead><tr><th>Parameter</th><th>In</th><th>Required</th><th>Description</th></tr></thead>
  <tbody>
  {% for p in op.parameters %}<tr><td><code>{{ p.name }}</code></td><td>{{ p.in }}</td><td>{% if p.required %}Yes{% else %}No{% endif %}</td><td>{{ p.description | markdownify | remove: "<p>" | remove: "</p>" }}</td></tr>
  {% endfor %}
  </tbody>
</table>
{% endif %}

{% if op.requestBody %}{% for c in op.requestBody.content %}<p><strong>Body:</strong> <code>{{ c[0] }}</code>{% if c[1].schema["$ref"] %}, the <code>{{ c[1].schema["$ref"] | split: "/" | last }}</code> schema{% endif %}{% if op.requestBody.required %} (required){% endif %}.</p>{% endfor %}{% endif %}

<table>
  <thead><tr><th>Status</th><th>Answer</th></tr></thead>
  <tbody>
  {% for r in op.responses %}<tr><td>{{ r[0] }}</td><td>{% if r[1]["$ref"] %}An <a href="/guide/api/#errors">error</a>{% else %}{{ r[1].description | markdownify | remove: "<p>" | remove: "</p>" }}{% for c in r[1].content %}{% if c[1].schema["$ref"] %} (<code>{{ c[1].schema["$ref"] | split: "/" | last }}</code>){% endif %}{% endfor %}{% endif %}</td></tr>
  {% endfor %}
  </tbody>
</table>

</section>
{% endif %}{% endfor %}{% endfor %}

## The apps' own operations {#app-only}

The Mahfouz apps call these operations with the web editor's session or the
desktop app's sign-in. They're listed so you know what the API serves, but
they carry no stability promise: one can change or go away in any release.
Don't build on them.

<table>
  <thead><tr><th>Operation</th><th>What it does</th></tr></thead>
  <tbody>
{% for entry in doc.paths %}{% assign path = entry[0] %}{% for m in entry[1] %}{% assign op = m[1] %}{% if op.responses and op["x-mahfouz-documented"] == false %}    <tr><td><code>{{ m[0] | upcase }} {{ path }}</code></td><td>{{ op.summary | markdownify | remove: "<p>" | remove: "</p>" }}</td></tr>
{% endif %}{% endfor %}{% endfor %}
  </tbody>
</table>

{% else %}

The reference couldn't be built when this page was published. Read the
OpenAPI document itself at
[`https://api.mahfouz.app/v2/openapi.json`](https://api.mahfouz.app/v2/openapi.json).

{% endif %}
