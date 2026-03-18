# Roadmap

## Current State

- Stable expense tracker core exists on `main`
- Two export direction experiments have been built and analyzed
- Prompt history and cross-model documentation now exist in-repo

## Near-Term Goals

- Decide whether to unify V2 and V3 into a Version 4 export system
- Keep `main` stable while experimentation continues in branches
- Maintain documentation and prompt history across sessions

## Recommended Next Major Milestone

### Version 4 Export Center

Target direction:

- V2 export engine for real file generation
- V3 workflow concepts for templates, scheduling, sharing, and history
- cleaner modular architecture than either experimental branch

## Product Improvements

- better export security hardening
- stronger accessibility pass across the app
- more explicit empty/error states
- larger dataset handling strategy

## Technical Improvements

- extract additional domain hooks where UI state is heavy
- introduce clearer export module boundaries if Version 4 is built
- consider server-backed persistence if the app grows beyond demo scope

## Deferred / Optional

- authentication
- multi-user sharing
- real Dropbox / Google Sheets / OneDrive integrations
- server-generated exports
- background job processing

## Non-Goals For Now

- full backend architecture
- production billing or auth flows
- true cloud sync across devices
