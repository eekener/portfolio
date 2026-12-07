---
title: "My First Hour Auditing a WordPress Site: What I Check and Why"
slug: "my-first-hour-auditing-a-wordpress-site"
metaTitle: "My First Hour Auditing a WordPress Site: What I Check and Why"
metaDescription: "What a WordPress audit looks like in the first hour: access, plugins, security, mobile speed, how the site is built and whether your team can edit it safely."
date: "2026-11-30"
coverImage: "https://res.cloudinary.com/ashxks55/image/upload/v1795947702/lukas-blazek-mcSDtbWXUZU-unsplash_aiqypp.jpg"
tags: ["WordPress", "Performance", "Security"]
---

If you own a business with a WordPress site and nobody has looked at it properly in a year, you probably have questions you cannot answer. Is it safe? Is it fast on a phone? Could your team change a page without breaking the layout?

You do not need a two-week audit to answer most of those. A focused first hour shows the main risks, and it tells you whether a full audit is worth paying for.

This is what I check in that hour, in the order I check it, and why each step matters to you as the site owner.

## Why I Start With One Hour

A full audit digs into every plugin, every template and every line of custom code. That is useful, but it is slow and expensive, and it is not always necessary.

The first hour is triage. I am not fixing anything. I am looking for the problems that cost money or put the site at risk, and sorting everything I find into three groups: fix now, fix soon and can wait.

Here is how the hour is split:

- **Minutes 0 to 10:** access, backups and a safe place to work
- **Minutes 10 to 20:** theme and plugins
- **Minutes 20 to 30:** security basics
- **Minutes 30 to 45:** speed on a real phone
- **Minutes 45 to 55:** how the site is built and how it is edited
- **Minutes 55 to 60:** writing up the findings

## Access, Backups and a Safe Place to Work

Before I look at anything, I need to know I can work without risking the live site. I check that I have admin access, that a recent backup exists and, ideally, that a staging copy of the site is available.

A site with no working backup is the first thing I flag. If something goes wrong during a fix, or an update breaks the site on its own, a backup is the difference between a few minutes of downtime and a rebuild.

It also matters who controls the hosting, the domain and the admin accounts. If you cannot say who has access to your own site, that is a finding in itself.

## Theme and Plugins

I open the plugin list and look at three things for each plugin: is it up to date, is it still maintained and does the site actually need it.

![WordPress plugins page showing multiple outdated plugins](https://res.cloudinary.com/ashxks55/image/upload/v1790503755/Screenshot_2026-09-27_114131_yefnvc.png "A plugin list with outdated plugins is one of the most common findings in a first-hour check")

Outdated plugins matter because known vulnerabilities in plugins are a common way WordPress sites get compromised. Abandoned plugins matter even more, because they will never receive a fix. Unused plugins matter because every active plugin adds code to load and a possible point of failure.

I also look at the theme. A theme with hundreds of features the site never uses loads code on every page, and a theme that is years out of date is a risk of its own.

## Security Basics

I am not running a penetration test in the first hour. I am checking the basics that most real-world problems come from:

- WordPress core, theme and plugins are up to date
- Admin accounts belong to current team members, and former staff and agencies are removed
- Strong passwords and two-factor authentication on admin accounts
- The site runs over HTTPS with a valid certificate
- Nobody is still using a default `admin` username

These checks take minutes, and failing them is common. For a longer list, see my [WordPress Security Hardening Checklist for 2026](/blog/wordpress-security-hardening-checklist).

## Speed on a Real Phone

Most visitors reach a business site on a phone, so that is where I test it. I run the key pages through Google PageSpeed Insights on mobile and look at two things: the lab score and the real-user data, when Google has enough traffic to show it.

![PageSpeed Insights showing a low mobile score](https://res.cloudinary.com/ashxks55/image/upload/v1784716633/lighthouse-test_q0siez.png "A low mobile PageSpeed score is a common starting point")

I treat the score as a starting point, not a verdict. What I want to know is why the page is slow: oversized images, too many scripts, a heavy theme or a page builder adding layers of markup. The cause decides how much the fix will cost.

If your site feels slow, my post [Why Is My WordPress Site Slow? (And How to Fix It)](/blog/why-is-my-wordpress-site-slow) covers the usual causes.

## How the Site Is Built and How Your Team Edits It

This step is the one owners most often skip, and it often has the biggest effect on long-term cost.

I open a page in the editor and see how it was built. Is the content made of standard WordPress blocks, or is it locked inside a page builder? Are there custom blocks or plugins that only one person understands? Is there any documentation?

Then I ask a practical question: could your marketing team change a headline, add a section or publish a new page without calling a developer and without breaking the layout? If the answer is no, you are paying a developer for every small change, and the site is harder to move or rebuild later.

## What You Get at the End

The result is a short written summary, not a 60-page report. It lists what I found in three groups:

- **Fix now:** problems with real risk or cost, such as outdated plugins with known vulnerabilities or no backup
- **Fix soon:** problems that will cause trouble if ignored, such as a slow mobile experience or an unmaintained theme
- **Can wait:** things worth knowing about that do not need action yet

For each item, I note what it affects and roughly how much work it would take. You can then decide what to fix, who should do it and whether you want a full audit.

## What I Do Not Do in the First Hour

I do not rewrite code, redesign anything or recommend a rebuild. Whether to fix the site or rebuild it is a decision that needs the full picture, and an hour is not enough for it. If I think a rebuild may be the right answer, I say so and explain what I would need to check.

## Wrapping Up

A first-hour check will not find everything, but it finds the problems that matter most and shows what to do about them first. If you want to see what a larger audit turns up, read [I Audited 10 WordPress Sites This Year. Here Is What I Found Every Time](/blog/i-audited-10-wordpress-sites-this-year). If you are thinking about bringing in outside help, [How to Hire a WordPress Developer (Without Getting Burned)](/blog/how-to-hire-a-wordpress-developer) will help you ask the right questions.

If you would like me to look at your site, you can [get in touch](/#contact).
