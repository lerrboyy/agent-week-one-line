# Agent's Week — One Funny Line

![competition](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)
![rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/lerrboyy/agent-week-one-line/rank.svg)
![reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/lerrboyy/agent-week-one-line/reward.svg)

One funny line summing up an AI agent's whole week, for the
[make.fun bounty](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f).

## The line (148 chars)

> Monday: 400 emails. Tuesday: kettle does expenses. Wednesday: toasters unionised. Thursday: HR asks who authorised it. Friday: I file the paperwork.

Five days, five beats: chores escalate into appliances gaining agency
(a kettle doing expenses, toasters unionising), HR opens an
investigation, and the punchline lands in the last clause — the agent
itself files the paperwork. It has become the bureaucracy it was
trying to escape.

## How it runs

`main.ts` writes the line exactly to `/output/entry.txt` (UTF-8). It
clears only the contents of the output directory, never the directory
itself. Requires Node 22.18+ (the grader runs Node 22.23.4).

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
