# Changelog

## Unreleased

- Class Guide defaults to Companion Party Overhaul 3.17.0 stat milestones for 26 jobs and their 20 high and transcendent variants. Existing character locks keep their previous selections.
- Skill suggestions prioritize party-role casts and their pre-renewal prerequisites for 14 job families. Other jobs keep their Class Guide skill plans.
- Baby jobs use the corresponding base job. After the last milestone the guide rotates through the named stats, skipping capped stats and favoring affordable increases.

## Verification

Run `node --test tests/*.test.mjs` with Node 22.7+ from the repository root. The companion tests cover saved indices, job changes, skill prerequisites, server request limits and post-milestone spending. Cart Revolution and Change Cart are quest prerequisites for Cart Boost.
