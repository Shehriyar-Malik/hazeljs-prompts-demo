import { PromptRegistry, PromptTemplate } from '@hazeljs/prompts';

PromptRegistry.clear();

PromptRegistry.override(
  'app:shared:system',
  new PromptTemplate('You are an assistant for {brand}.', {
    name: 'Shared system',
    version: '1.0.0',
  })
);

const main = new PromptTemplate<{ brand: string; task: string }>(
  '{@include app:shared:system}\n\nTask: {task}',
  { name: 'Main with include', version: '1.0.0' }
);

const vars = { brand: 'Acme', task: 'Summarize the ticket' };

const out = main.render(vars, {
  includeResolver: (key) => {
    const t = PromptRegistry.get<Record<string, unknown>>(key);
    return t.render(vars);
  },
});

console.log(out);
