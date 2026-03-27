import { PromptTemplate } from '@hazeljs/prompts';

const rag = new PromptTemplate<{ query: string; context: string }>(
  'Use the context to answer.\n\nContext:\n{context}\n\nQuestion:\n{query}',
  { name: 'RAG answer', version: '1.0.0' }
);

console.log(
  rag.render({
    query: 'What is HazelJS?',
    context: 'HazelJS is a TypeScript-first Node.js framework.',
  })
);
