import { User } from 'oidc-client';
import { createOidcAuth, SignInType, LogLevel } from 'vue-oidc-client/vue3';
import { WebStorageStateStore } from 'oidc-client';
import { Config } from 'src/config';
import { UserService } from 'layouts/service';

const oidcStore = new WebStorageStateStore({
  prefix: 'six-iam',
  store: window.localStorage,
});

const idsrvAuth = createOidcAuth(
  'main',
  SignInType.Window,
  Config.appRootUrl,
  {
    authority: Config.oauthServer,
    client_id: Config.oauthClientId,
    response_type: 'code',
    scope: Config.oauthClientScopes,
    automaticSilentRenew: true,
    //post_logout_redirect_uri: 'http://192.168.0.105:8088/',
    //redirect_uri: 'http://192.168.0.105:8088/',
    prompt: 'login',
    monitorSession: true,
    userStore: oidcStore,
  },
  console,
  LogLevel.Debug
);

// handle events
idsrvAuth.events.addAccessTokenExpiring(function () {
  //idsrvAuth.signIn()
  // eslint-disable-next-line no-console
  console.log('access token expiring');
});

idsrvAuth.events.addAccessTokenExpired(function () {
  // eslint-disable-next-line no-console
  console.log('access token expired');
});

idsrvAuth.events.addSilentRenewError(function (err: Error) {
  // eslint-disable-next-line no-console
  console.error('silent renew error', err);
  // if the SilentRenew is failed, call the signIn to refresh the token
  idsrvAuth.signIn();
});

idsrvAuth.events.addUserLoaded(function (user: User) {
  // eslint-disable-next-line no-console
  console.log('user loaded', user);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  UserService.getUserInfo((response: any) => {
    Config.userGuid = response.data.user.id;
    console.debug('user is load: ' + Config.userGuid);
  }, () => {
    console.debug("can't load the user info");
  })
});

idsrvAuth.events.addUserUnloaded(function () {
  // eslint-disable-next-line no-console
  console.log('user unloaded');
});

idsrvAuth.events.addUserSignedOut(function () {
  // eslint-disable-next-line no-console
  console.log('user signed out');
});

idsrvAuth.events.addUserSessionChanged(function () {
  // eslint-disable-next-line no-console
  alert('user session changed');
  console.log('user session changed');
});

export { idsrvAuth, oidcStore };
