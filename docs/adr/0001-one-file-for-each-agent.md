# 0001: What an agent is, and one file for each

Status: accepted, 2026-12-29

## Context

Flisk has places to run agents (Fleet, Host), work for them (Jobs) and an example (Flisk Bot), but no list where a person finds a ready one. "Agent" is used for almost everything, so the list needs a clear line. Part of the plan is [one catalog for each kind of thing](https://github.com/flisk-sh/awesome-claude-skills/blob/main/docs/adr/0001-one-repository-for-each-catalog.md).

## Decision

1. **An agent is a worker.** A person gives it a goal, and it chooses the steps and does them. Something that only gives an agent a tool is an MCP server, and something that only teaches it a job is a skill.
2. **Each file says what the agent can touch**, in the field `touches`. An agent acts by itself, so that is what a person has to know first. `runs` says where it works.
3. **The groups say which model it needs**: Claude Code, or a model you choose. Our own agents do not run on Claude by default, and the list says so.
4. **One agent is one file**, `docs/agents/<id>.json`. README.md and agents.flisk.si are made from them.

## Alternatives

- **The name `awesome-ai-agents`.** It is taken by a list with over 31,000 stars.
- **Only agents that run on Claude.** Clear, but it leaves out well-known ones that work with Claude and with other models.

## Consequences

- We take `touches` from what a project says about itself. We do not test it, and the page asks people to begin with a small job.
