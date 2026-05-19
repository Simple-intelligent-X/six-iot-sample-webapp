import { oauthApi, softApApi } from 'boot/axios';
import { oidc } from 'boot/oidc';

export class UserService {

  static userInfoURL = '/userinfo';
  // constructor() {
  //   //
  // }
  static getUserInfo(
    thenFun?: (result: object) => void,
    catchFun?: (e: object) => void,
    finalFun?: () => void
  ) {
    const userInfoUrl = UserService.userInfoURL;
    oauthApi.get(userInfoUrl, {
      headers: {
        Authorization: 'Bearer ' + oidc.accessToken,
      },
    }).then((response) => {
      if (thenFun) {
        thenFun(response.data);
      }
    }).catch((e) => {
      if (catchFun) {
        catchFun(e);
      }
    }).finally(() => {
      if (finalFun) {
        finalFun();
      }
    });
  }
}

export class SoftApService {
  static pingURL = '/ping';
  static provisionStatusURL = '/provision/status';
  static provisionCredentialsSubmitURL = '/provision/credentials'
  static ping(
    thenFun?: (result: object) => void,
    catchFun?: (e: object) => void,
    finalFun?: () => void
  ) {
    const url = SoftApService.pingURL;
    softApApi.get(url, {
      // headers: {
      //   Authorization: 'Bearer ' + oidc.accessToken,
      // },
    }).then((response) => {
      if (thenFun) {
        thenFun(response.data);
      }
    }).catch((e) => {
      if (catchFun) {
        catchFun(e);
      }
    }).finally(() => {
      if (finalFun) {
        finalFun();
      }
    });
  }

  static getProvisionStatus(
    thenFun?: (result: object) => void,
    catchFun?: (e: object) => void,
    finalFun?: () => void
  ) {
    const url = SoftApService.provisionStatusURL;
    softApApi.get(url, {
      timeout: 5000,
      // headers: {
      //   Authorization: 'Bearer ' + oidc.accessToken,
      // },
    }).then((response) => {
      if (thenFun) {
        thenFun(response.data);
      }
    }).catch((e) => {
      if (catchFun) {
        catchFun(e);
      }
    }).finally(() => {
      if (finalFun) {
        finalFun();
      }
    });
  }

  static submitProvisionStatus(
    ssid: string,
    pass: string,
    userGlobalUuid: string,
    thenFun?: (result: object) => void,
    catchFun?: (e: object) => void,
    finalFun?: () => void
  ) {
    const url = SoftApService.provisionCredentialsSubmitURL;
    const postData = new URLSearchParams()
    postData.append('ssid', ssid)
    postData.append('pass', pass)
    postData.append('userGlobalUuid', userGlobalUuid)
    softApApi.post(url, postData, {
      // headers: {
      //   Authorization: 'Bearer ' + oidc.accessToken,
      // },
    }).then((response) => {
      if (thenFun) {
        thenFun(response.data);
      }
    }).catch((e) => {
      if (catchFun) {
        catchFun(e);
      }
    }).finally(() => {
      if (finalFun) {
        finalFun();
      }
    });

  }
}
