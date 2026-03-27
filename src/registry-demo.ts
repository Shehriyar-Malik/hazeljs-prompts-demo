import { PromptRegistry, PromptTemplate } from '@hazeljs/prompts';

PromptRegistry.clear();

PromptRegistry.register(
  'app:demo:greeting',
  new PromptTemplate('Hello, {name}!', { name: 'Greeting', version: '1.0.0' })
);

PromptRegistry.override(
  'app:demo:greeting',
  new PromptTemplate('Hi {name}, welcome back.', { name: 'Greeting', version: '1.1.0' })
);

const t = PromptRegistry.get<{ name: string }>('app:demo:greeting');
console.log(t.render({ name: 'Ada' }));
console.log('Keys:', PromptRegistry.list());
console.log('Versions for app:demo:greeting:', PromptRegistry.versions('app:demo:greeting'));
