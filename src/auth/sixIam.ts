import { oidc } from 'boot/oidc';
import { api } from 'src/boot/axios';
import { Config } from 'src/config';

export class SixIamClientService {
  static logout(
    username: string,
    samlSessionIndex?: string,
    thenFun?: (result: object) => void,
    catchFun?: (e: object) => void,
    finalFun?: () => void
  ) {
    //if your IDP federated with SAML IDP, please use logoutGet
    //this.logoutGet(thenFun, catchFun, finalFun);
    this.postLogout(username, samlSessionIndex, thenFun, catchFun, finalFun)
  }

  static getLogout() {
    window.location.href = Config.logoutUrl;
    window.localStorage.clear();
    window.sessionStorage.clear();
  }

  static postLogout(
    username: string,
    samlSessionIndex?: string,
    thenFun?: (result: object) => void,
    catchFun?: (e: object) => void,
    finalFun?: () => void
  ) {
    const formData = new FormData();
    formData.append('clientId', Config.oauthClientId);
    formData.append('username', username);
    if (samlSessionIndex) {
      formData.append('samlSessionIndex', samlSessionIndex);
    }
    //formData.append('username');
    api.post(Config.logoutUrl, formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: 'Bearer ' + oidc.accessToken,
      },
    })
      .then((response) => {
        window.localStorage.clear();
        window.sessionStorage.clear();
        window.location.replace(
          Config.postLogoutRedirect + '?logoutToken=' + response.data.token
        );
        if (thenFun) {
          thenFun(response.data);
        }
      })
      .catch((e) => {
        console.warn('logout fail: ' + JSON.stringify(e));
        if (catchFun) {
          catchFun(e);
        }
      })
      .finally(() => {
        if (finalFun) {
          finalFun();
        }
      });
  }
}
