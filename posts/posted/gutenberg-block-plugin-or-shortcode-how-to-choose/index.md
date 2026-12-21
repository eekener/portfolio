---
title: "Gutenberg Block, Plugin or Shortcode: How to Choose for Your Site"
slug: "gutenberg-block-plugin-or-shortcode-how-to-choose"
metaTitle: "Gutenberg Block, Plugin or Shortcode: How to Choose for Your Site"
metaDescription: "Need a new feature on your WordPress site? Learn the difference between a Gutenberg block, a plugin and a shortcode, and how to choose the right one for your needs."
date: "2026-12-21"
coverImage: "https://res.cloudinary.com/ashxks55/image/upload/v1785847104/javascript-code_jz1mhb.jpg"
tags: ["WordPress", "Gutenberg", "Plugins"]
---

When you ask a developer for something new on your WordPress site, you will often hear one of three answers: "I can build a block", "you need a plugin" or "I will add a shortcode". All three can be right, and all three can be wrong, depending on what you need.

The confusing part is that these options are not the same kind of thing. A plugin is a way of packaging functionality. A block and a shortcode are two ways of letting editors place something on a page. This guide explains each one in plain language and gives you a simple way to choose.

## The Three Options in Plain Words

**A shortcode** is a short piece of text in square brackets, such as `[contact-form]`, that you type into a page. WordPress replaces it with something else when the page is displayed. Shortcodes are the older approach and have been part of WordPress for many years.

**A Gutenberg block** is a building piece you insert in the editor, like a paragraph or an image. A custom block can show a pricing table, a testimonial or a team member card. Editors fill in fields and see a preview while they work.

**A plugin** is a package of code that adds features to your site. A plugin can add a contact form system, an events calendar or custom data types. It can also contain blocks, shortcodes or both. So the question is rarely "block or plugin". It is usually "what should this feature be, and how will editors place it?"

## When a Gutenberg Block Is the Right Choice

Choose a block when your editors need to place something on a page, change its content and see how it will look.

Typical examples are a call to action, a testimonial slider, a pricing section or a team list. Blocks work well because they are part of the editor your team already uses. They show a live preview, they store content in a clean, structured way and they can stay consistent with your design.

Blocks also help with speed. A well-built block loads its code only on pages where it appears. For the technical detail, see [How to Use block.json to Register Gutenberg Blocks the Right Way](/blog/how-to-use-block-json-to-register-gutenberg-blocks).

![The Gutenberg editor showing a custom block being edited](https://res.cloudinary.com/ashxks55/image/upload/v1784716602/gutenberg-editor_tlfgyr.png "Editors place and edit blocks with a live preview in the WordPress editor")

The one condition is that the blocks should live in a plugin, not in your theme. That way they keep working if you change your design later. You can read more about how this works in [How a Custom Gutenberg Block Project Works, From Brief to Handover](/blog/how-a-custom-gutenberg-block-project-works).

## When a Plugin Is the Right Choice

Choose a plugin when you need a feature that works across your site or behind the scenes, rather than a piece of content on one page.

Examples include a booking system, an integration with your CRM, a membership area, a custom type of content such as events or case studies, or a feature that runs automatically. These need logic, data storage and settings that a single block cannot provide.

You then have two routes: use an existing plugin or build a custom one. An existing plugin is usually cheaper and faster, as long as it is well maintained and does what you need without extras. Every plugin you add also adds weight and risk, which is why [Why Too Many WordPress Plugins Are Killing Your Site](/blog/why-too-many-wordpress-plugins-are-killing-your-site) and [Why WordPress Plugin Quality Matters More Than You Think](/blog/why-wordpress-plugin-quality-matters) are worth reading before you install another one.

A custom plugin makes sense when no existing plugin fits, when you only need a small part of what a large plugin does, or when the feature is specific to your business. For a closer look at how that works, read [How to Create a Custom Block Plugin for WordPress](/blog/how-to-create-a-custom-block-plugin-for-wordpress).

![A custom WordPress plugin file structure in VS Code](https://res.cloudinary.com/ashxks55/image/upload/v1785847103/cta-files_ewip4u.png "A custom plugin is an organised package of code that adds exactly the features you need")

## When a Shortcode Is the Right Choice

Shortcodes are still useful, but in fewer situations than before.

A shortcode can be a pragmatic choice when the content has to appear somewhere that blocks cannot reach, such as older theme templates, text widgets or a classic editor setup. It is also common on older sites that already use many shortcodes, where replacing all of them at once would not be worth the cost.

The weaknesses are worth knowing:

- **No clear preview.** Editors see the bracketed text, not the result, unless extra work is done.
- **Fragile content.** If the plugin that provides a shortcode is removed, the shortcode appears on the live page as raw text.
- **Less structure.** Settings are typed as text inside the brackets, so mistakes are easy to make and hard to spot.
- **Weaker control over speed.** Many plugins load their code on every page, even where the shortcode is not used.

For new work, a block is usually the better option. If your site already uses shortcodes, there is no need to panic. Plan to replace the important ones gradually and leave the rest.

## Five Questions That Decide It

When you are not sure, these questions usually point to the answer:

1. **Is it content or a feature?** Content that editors place on pages suggests a block. A site-wide behaviour suggests a plugin.
2. **Who will use it?** If non-technical editors use it every week, choose the option with a visual preview and clear fields.
3. **Does it need to survive a theme change?** If yes, make sure it lives in a plugin, not in the theme.
4. **Does something that already exists do this?** Check for a well-maintained plugin before paying for a custom build.
5. **Where does it need to appear?** If it must work in a place blocks cannot reach, a shortcode may be the practical answer.

## A Simple Rule of Thumb

- Editors place it on a page and change its content: **a block, built inside a plugin**
- It adds behaviour, data or integrations to the whole site: **a plugin**
- It has to work somewhere blocks cannot, or the site already depends on shortcodes: **a shortcode**

Many real projects use a mix. A plugin provides the feature, and a block lets editors place it. That combination is often the cleanest result.

## What to Ask Your Developer

A good developer will not push one option. They will ask what you need to achieve, who will use it and what already exists on your site, and then explain why they recommend a block, a plugin or a shortcode. If you are still choosing who to work with, [10 Questions to Ask Before Hiring a Gutenberg Developer](/blog/10-questions-to-ask-before-hiring-a-gutenberg-developer) shows what to look for in their answers.

If you are not sure which option your project needs, you can [get in touch](/#contact) and describe what you are trying to do. I will tell you which approach I would use and why.
