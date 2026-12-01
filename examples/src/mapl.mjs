import evaluate from 'runtime-compiler';
import { hook, route, compile, text } from '@mapl/framework';

const router = route.group(
  [
    hook.error((e, c) => {
      console.error(e);
      c.status = 500;
      return text(c, 'error');
    }),
  ],
  route.get('/:id', (c, params) => text(c, params.id)),
  route.get('*', (c) => text(c, c.req.url)),
);

export default {
  fetch: evaluate(compile(router))(router),
};
