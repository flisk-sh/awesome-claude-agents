// What is different between the catalogs that share this code (docs/adr/0002). Everything else is the same file in each.
const RUNS = { computer: 'On your computer', github: 'On GitHub Actions', web: 'On its own website' };
const sentence = (v) => typeof v === 'string' && v.trim() === v && v.length > 0 && v.length <= 120 && /\.$/.test(v) && !/[\r\n]/.test(v);

export const KIND = {
  id: 'agents',
  one: 'agent',
  title: 'Awesome Claude Agents',
  lede: 'Give an agent a goal, and it does the steps.',
  about: 'An agent is an AI worker. You say what you want, and it chooses the steps and does them until the job is done. It can use skills and MCP servers on the way.',
  repo: 'flisk-sh/awesome-claude-agents',
  site: 'https://agents.flisk.si',
  icon: 'bot',
  care: 'An agent acts for you, so look at what it can touch before you start it. Begin with a small job, keep its questions on, and give it only the keys it needs.',
  more: [
    ['Awesome Claude Skills', 'https://github.com/flisk-sh/awesome-claude-skills', 'Teach Claude a job'],
    ['Awesome Claude Apps', 'https://github.com/flisk-sh/awesome-claude-apps', 'Apps you open and use'],
    ['Awesome MCP Servers', 'https://github.com/flisk-sh/awesome-mcp-servers', 'Tools that Claude can use'],
  ],
  // In the order of the page. "flisk" groups are for our own.
  groups: [
    { title: 'By Flisk', by: 'flisk', about: 'Made by us. They do not run on Claude by default: each one says which model it uses.' },
    { title: 'Works with many models', by: 'community', about: 'Made by people outside Flisk. You choose the model, and Claude is one of them.' },
    { title: 'Runs on Claude Code', by: 'community', about: 'Made by people outside Flisk. They need Claude Code, and use your own plan or key.' },
  ],
  // Fields only this catalog has: name -> [is it right?, what to write]
  fields: {
    runs: [(v) => typeof v === 'string' && Object.hasOwn(RUNS, v), `one of ${Object.keys(RUNS).join(', ')}`],
    touches: [sentence, 'what it can read, change or run, in one sentence of up to 120 characters'],
  },
  example: { runs: 'computer', touches: 'Reads and changes the files in the folder you start it from.' },
  facts: (e) => [RUNS[e.runs], e.touches].filter(Boolean),
};
