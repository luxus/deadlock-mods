# Changelog

All notable changes to Commend are documented here. A release takes its
notes from its section here.

## [Unreleased]

## [2.0.2] - 2026-11-30

### Added

- Optional "Mute commend sounds" toggle (`mute`, off by default) to silence commend send and receive UI sounds on post-game screens and notifications.

### Changed

- Renamed from `deadlock-commend` to `commend` (`Commend`); existing Addon Settings preferences are preserved.

## [2.0.1] - 2026-11-25

### Changed

- The vendored Addon Settings library moves from 1.2.3 (`BUILD` 9) to 1.2.6 (`BUILD` 13): the ADDONS
  list grows to 880 px before it scrolls (1.2.4), multi-layout registrations work (1.2.5), and the
  Activated bubble recursion and the alias-unset-on-takeover are fixed (1.2.6).

## [2.0.0] - 2026-11-23

- The mod as it moved into this repository: post-game commend buttons on the Team, Scoreboard and MVP
  screens, a settings tab in CompLock HUD++ or the ADDONS window, and localization.
- Earlier history is in the [deadlock-qol-mods repository](https://github.com/luxus/deadlock-qol-mods).
