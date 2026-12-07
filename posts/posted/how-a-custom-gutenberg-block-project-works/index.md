---
title: "How a Custom Gutenberg Block Project Works, From Brief to Handover"
slug: "how-a-custom-gutenberg-block-project-works"
metaTitle: "How a Custom Gutenberg Block Project Works, From Brief to Handover"
metaDescription: "What to expect when you hire a developer for custom Gutenberg blocks: the brief, scoping, build, review and handover, and what you need to provide at each stage."
date: "2026-12-13"
coverImage: "https://res.cloudinary.com/ashxks55/image/upload/v1785156920/web-design-layout_n4ikcn.jpg"
tags: ["WordPress", "Gutenberg", "Block Development"]
---

If you have never commissioned custom Gutenberg blocks, it is hard to know what the project will look like. How long does it take? What does the developer need from you? What do you actually receive at the end?

Most problems in block projects do not come from the code. They come from unclear expectations at the start and a thin handover at the end. This post walks through how I run a custom block project from the first conversation to the final handover, so you know what to expect and where your input matters most.

## What You Are Actually Buying

A custom Gutenberg block is a reusable building block for your content editors. Instead of asking a developer to change the page every time, your team inserts a block, fills in a few fields and the design stays consistent.

Good custom blocks do three things. They match your design exactly, they are simple for editors to use and they keep the site fast by loading only the code they need. That is the standard each stage below is built around.

Here are the eight stages, with what you provide and what you get at each one:

1. **Brief:** you provide goals, examples and design files. You get a clear picture of the project.
2. **Scoping:** you provide answers and decisions. You get a written block specification.
3. **Agreement:** you approve the scope and price. You get a defined scope and a start date.
4. **Setup:** you provide access to hosting and the site. You get a safe staging environment.
5. **Build:** you give quick feedback. You get working blocks on staging.
6. **Review:** your real editors test the blocks. You get a list of fixes, then the fixes.
7. **Launch:** you give the go-ahead. You get blocks live on your site.
8. **Handover:** you ask questions. You get documentation and a walkthrough.

## 1. The Brief

Everything starts with a conversation about what you need and why. I want to understand the problem before I think about blocks: what your editors struggle with today, what the site needs to do and who will use it.

Design files help a lot. A Figma file or even a set of screenshots shows me what each block should look like. If you have a site that already exists, I look at it to see what the blocks need to work with.

## 2. Scoping and the Block Specification

This is the stage I would never skip. Before any building starts, I turn the brief into a written list of blocks. For each block, the specification covers:

- What the block does and where it will be used
- What the editor can change, such as text, images, links and colours
- How it behaves on mobile
- Any variations, such as a light and a dark version
- What happens when content is missing or very long

Writing this down prevents the most common cause of project cost overruns: two people with different pictures of the same block. It also gives you something concrete to approve. If you want to know what a good specification contains, that is a topic I will cover separately.

## 3. Agreement

Once the specification is clear, I put the scope, the price or estimate, the timeline and what is out of scope in writing. Out of scope matters as much as in scope. It is where surprises hide.

If you are weighing up quotes, my post [Why Cheap WordPress Development Costs More in the Long Run](/blog/why-cheap-wordpress-development-costs-more) explains why the lowest price often leaves the largest bill later.

## 4. Setup

Before I build anything, I need a safe place to work. That means a staging copy of your site, or a local development setup, plus access to the code repository if you have one. I never build directly on the live site.

I also check what the site already runs on: which theme, which plugins and which version of WordPress. Blocks have to work with what is there, so it is better to know early.

![The Gutenberg editor with a custom block being edited](https://res.cloudinary.com/ashxks55/image/upload/v1784716602/gutenberg-editor_tlfgyr.png "Custom blocks are built and tested inside the real editor on a staging site")

## 5. The Build

I build the blocks one at a time, starting with the ones that matter most or carry the most risk. Each block is registered properly with a `block.json` file, which keeps the code organised and makes sure its styles and scripts load only on pages that use the block.

Blocks live in a plugin rather than inside the theme. That way they keep working if you change your theme later, which saves you from a rebuild.

Accessibility and performance are part of the build, not a later extra. Blocks need to work with a keyboard, have readable contrast and add as little code as possible. Fixing these things afterwards costs more than doing them from the start.

During this stage I share working blocks on staging as they are ready, so you can see progress and give feedback early rather than at the end.

## 6. Review

This is where your real editors matter. The person who will use the blocks every week should try them on staging and do real work: add a block, fill it in, change it, move it, delete it and look at it on a phone.

Developers are bad at finding editor problems because we know how the block is meant to work. Your editors will find the confusing label or the missing option in minutes. I collect the feedback in one list, fix it and ask you to check again.

## 7. Launch

Launch is a short, planned step. I take a backup, move the blocks to the live site, check each one in the live editor and on the front end, and watch for errors. If anything looks wrong, I can roll back to the backup.

If you already have pages built with an older page builder, we agree beforehand whether those pages stay as they are or move to the new blocks. Moving content is a separate piece of work with its own risks, and it is better decided in the scope than at launch.

## 8. Handover

A project is not finished until you can run the result without me. A good handover includes:

- The finished code, delivered in your repository or as an agreed package
- A short guide for editors: which blocks exist, what each field does and when to use which
- Notes for the next developer: how the blocks are structured, how to build the code and how to add a new block
- A walkthrough session where I show your team how everything works
- A defined support period for fixes to problems in the delivered work

If a developer cannot hand over the work in a form that someone else could continue, you are tied to them. That is the opposite of what a handover is for.

![A custom Gutenberg block plugin file structure in VS Code](https://res.cloudinary.com/ashxks55/image/upload/v1785847103/cta-files_ewip4u.png "A clean block plugin structure is part of what a handover delivers")

## What Makes a Block Project Go Well

After the process comes the question of what makes it work. In my experience it comes down to four things:

1. **A clear brief and a written specification.** Most expensive changes start as an unwritten assumption.
2. **One decision-maker.** Feedback from five people with different opinions slows everything down.
3. **Real editors in the review.** They find problems that no amount of developer testing will.
4. **A proper handover.** It turns a one-off delivery into something your team can own.

## Wrapping Up

A custom block project is not mysterious. It has a clear order, and you control the stages that matter most: the brief, the decisions in the specification and the review. If you are still deciding who to hire, read [How to Hire a WordPress Developer (Without Getting Burned)](/blog/how-to-hire-a-wordpress-developer) first. If you want to see what the technical side looks like, [How to Create a Custom Block Plugin for WordPress](/blog/how-to-create-a-custom-block-plugin-for-wordpress) walks through it.

If you have a block project in mind, you can [get in touch](/#contact) and tell me what you need.
