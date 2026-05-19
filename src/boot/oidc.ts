import { boot } from 'quasar/wrappers';
import { idsrvAuth, oidcStore } from '../auth/idsrvAuth';

export default boot(async ({ app, router }) => {
  await idsrvAuth.startup().then((ok) => {
    if (ok) {
      console.debug('set the oidc global property');
      idsrvAuth.useRouter(router);
      app.config.globalProperties.$oidc = idsrvAuth;
    } else {
      console.log('Startup was not ok');
    }
  });
});

export { idsrvAuth as oidc, oidcStore as oidcStore };
