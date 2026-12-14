---
name: archan.dev
description: "A single-page engineering profile with a monochrome palette."
colors:
  accent-ink: "light-dark(#303030, #e0e0e0)"
  canvas: "light-dark(#fafafa, #151515)"
  ink: "light-dark(#202020, #f2f2f2)"
  muted-ink: "light-dark(#555555, #bcbcbc)"
  hairline: "light-dark(#d4d4d4, #484848)"
  surface: "light-dark(#f0f0f0, #222222)"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.15rem, 6.05vw, 5.6rem)"
    fontWeight: 700
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.7vw, 2.35rem)"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
spacing:
  page-width: "76rem"
  stack-column: "19rem"
  stack-gap: "1rem"
components:
  stack-group:
    backgroundColor: "{colors.surface}"
    padding: "1.15rem 1.25rem"
  inline-link:
    textColor: "{colors.accent-ink}"
---

# Design System

## Overview

A typographic introduction leads into Experience, Lab, Education, Stack, and Contact. Geist carries the narrative, and Geist Mono marks dates and footer time.

## Colors

Both modes use grayscale. Accent ink marks links, focus, and the role line. The icon toggle follows the device preference until the visitor chooses light or dark. Manual choices persist.

## Layout

The introduction uses two columns above 55rem and stacks below. Section links are visible above 48rem. The wordmark and theme toggle stay visible at every width. Experience and Education use a dated column that stacks at 35rem. The stack groups reflow into as many columns as fit, with a full-width single column on narrow screens.

## Components

Each stack group uses a heading and a semantic list of technologies. A subtle surface and a single top rule distinguish each group.

The F1 RL Racing entry contains a collapsed grayscale replay of two Monza laps. Playback begins when the visitor presses Play. Both iteration numbers and lap times are available as text.
