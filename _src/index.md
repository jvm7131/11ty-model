---
title: Home
layout: base.njk
---

## Understanding AI Slop

Explore what AI slop is, why it is spreading across the internet, how it affects viewers and creators, and how to recognize it.

## Quick: what's your guess?

<p>What percentage of videos shown to a brand-new YouTube account do you think are AI slop?</p>
<label for="guess">Your guess: <output id="shown">50</output>%</label>
<input id="guess" type="range" value="50" oninput="document.getElementById('shown').textContent = this.value">
<button type="button" onclick="document.getElementById('result').textContent = 'You guessed ' + document.getElementById('guess').value + '%. The study found more than 20%. Where AI goes next is still a choice, and people can influence it.'">Show me</button>
<p id="result" aria-live="polite"></p>

[View My AI Slop Guide](guide.html)

## Sources

<ul>
{% for item in zotero %}
<li><a href="{{ item.data.url }}">{{ item.data.title }}</a></li>
{% endfor %}
</ul>

[Browse my full Zotero library](https://www.zotero.org/groups/6650817/the_rise_of_ai_slope/library)

### How I used AI

I used Claude (AI) troubleshoot errors .