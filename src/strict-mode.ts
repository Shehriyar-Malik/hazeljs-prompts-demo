import { PromptTemplate } from '@hazeljs/prompts';

const tpl = new PromptTemplate<{ query: string; context: string }>(
  'Q: {query}\nC: {context}',
  { name: 'Strict demo', version: '1.0.0' }
);

try {
  tpl.render({ query: 'only one' } as any, { strict: true });
} catch (e) {
  console.log('Strict mode caught missing variable:');
  console.log((e as Error).message);
}
