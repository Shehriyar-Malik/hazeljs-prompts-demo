import { PromptTemplate } from '@hazeljs/prompts';

const tone = new PromptTemplate<{ tone?: string }>(
  '{#if tone}Write in a {tone} tone.\n{/if}Answer briefly.',
  { name: 'Conditional tone', version: '1.0.0' }
);

console.log('--- With tone ---\n');
console.log(tone.render({ tone: 'friendly' }));
console.log('\n--- Without tone ---\n');
console.log(tone.render({}));

const bullets = new PromptTemplate<{ items: string[] }>(
  '{#each items}- {.}\n{/each}',
  { name: 'Bullet list', version: '1.0.0' }
);

console.log('\n--- Bullets ---\n');
console.log(bullets.render({ items: ['First', 'Second'] }));

const rag = new PromptTemplate<{ query: string; context: string }>(
  'Context:\n{context}\nQuestion:\n{query}',
  { name: 'RAG answer', version: '1.0.0' }
);

console.log('\n--- Placeholder names (variables()) ---\n');
console.log(rag.variables());
