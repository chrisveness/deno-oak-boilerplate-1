/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */
/* Deno/Oak boilerplate-1: Hello World                                 © 2024 Chris Veness / MTL  */
/*                                                                                                */
/* Absolute minimal example using single file for routes & handlers.                              */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

import { Application, Router } from '@oak/oak';

const app = new Application();
const router = new Router();

router.get('/', (ctx) => {
    ctx.response.body = 'Hello world';
});

app.use(router.routes());

// create server
app.addEventListener('listen', function() {
    console.info(`Hello world server listening on 8080`);
});
app.listen({ port: 8080 });
