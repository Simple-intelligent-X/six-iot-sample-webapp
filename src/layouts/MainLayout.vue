<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar class="q-pa-sm">
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />

        <q-toolbar-title class="app-title-info">
          <q-avatar class="app-title-logo">
            <img :src="appIconUrl" />
          </q-avatar>
          {{ navbarTitle }}
        </q-toolbar-title>

        <!-- <q-toolbar-title class="app-title-org-tree-menu">
          Workspace :
          <q-btn color="secondary" :label="selOrgBtnLabel" no-caps rounded>
            <q-menu auto-close>
              <q-list style="min-width: 100px">
                <q-item clickable v-for="org in orgChainArray" :key="org.name" @click="selOrg(org)">
                  <q-item-section>{{ org.labelInMenu }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </q-toolbar-title> -->

        <!-- <q-space></q-space> -->

        <q-btn icon="manage_accounts" dense flat round>
          <q-menu fit scroll-target="body">
            <div class="row no-wrap q-pa-md">
              <div class="column" style="">
                <q-list class="rounded-borders text-primary">
                  <q-item>
                    <q-select @click.prevent v-model="locale" :options="localeOptions" rounded outlined borderless dense
                      emit-value map-options options-dense style="min-width: 150px" @update:model-value="localeUpdated">
                      <template v-slot:prepend>
                        <q-icon name="translate" />
                      </template>
                    </q-select>
                  </q-item>
                  <q-separator spaced />

                  <!-- <router-link :to="resetPwdUrl ? openUrl(resetPwdUrl) : ''" target="external ? '_blank' : ''"
                    :style="{ 'text-decoration': 'none' }" class="menu-doc-link"> -->
                  <q-item clickable :href="resetPwdUrl" target="_self">
                    <q-item-section avatar>
                      <q-icon name="password" />
                    </q-item-section>
                    <q-item-section>{{ sideMenuPwd }}</q-item-section>
                  </q-item>
                  <!-- </router-link> -->

                  <q-item clickable :href="securitySettingUrl" target="_blank">
                    <q-item-section avatar>
                      <q-icon name="security" />
                    </q-item-section>
                    <q-item-section>{{ sideMenuSecuritySetting }}</q-item-section>
                  </q-item>

                  <q-separator spaced />

                  <q-item clickable v-ripple>
                    <q-item-section avatar>
                      <q-icon name="contacts" />
                    </q-item-section>
                    <q-item-section>{{ sideMenuAbout }}</q-item-section>
                  </q-item>

                  <q-separator spaced />
                  <q-item>
                    <q-item-section><q-chip square icon="star_outline" color="primary" text-color="white">{{
                      sideMenuVersion }}</q-chip></q-item-section>
                  </q-item>
                </q-list>
              </div>

              <q-separator vertical inset class="q-mx-md" />

              <div class="column items-center q-pl-md q-pr-md">
                <div class="text-h4 q-mb-md">
                  <q-icon color="secondary" name="account_circle" />
                </div>
                <p class="text-h5 q-mb-md account-name-in-menu">
                  {{ account }}
                </p>
                <q-btn outline rounded class="q-mt-sm" size="sm" color="secondary" icon="logout" :label="sideMenuLogout"
                  no-caps @click="logout" no-wrap />
              </div>
            </div>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer show-if-above v-model="leftDrawerOpen" side="left" bordered>
      <DrawerMainMenu></DrawerMainMenu>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useQuasar } from 'quasar';
import { oidc } from 'boot/oidc';
//import { useOrgChainStore } from 'src/stores/orgchain-store'
//import { Organization } from 'pages/organization/models'
import { SixIamClientService } from 'src/auth/sixIam';
//import { useUpdatingItemsStore } from 'stores/updating-items-store'
import { Util } from 'components/service';
import { Config } from 'src/config';
//import { useI18n } from 'vue-i18n'
import { useMultiLangs } from 'components/langs';
import { useI18nLocaleStore } from 'src/stores/i18n-locale-store';
import { UserService } from './service';


import DrawerMainMenu from 'components/DrawerMainMenu.vue';

export default defineComponent({
  components: {
    DrawerMainMenu,
  },

  setup() {

    const $q = useQuasar();

    onMounted(() => {
      if (!Config.userGuid) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        UserService.getUserInfo((response: any) => {
          Config.userGuid = response.user.id;
          //Util.notifyInfo($q, 'user is load: ' + Config.userGlobalUuid);
        }, () => {
          Util.notifyError($q, "can't load the user info");
        })
      }
    })

    function parseSubClaimInJwt(token: string) {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        window
          .atob(base64)
          .split('')
          .map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          })
          .join('')
      );

      const payload = JSON.parse(jsonPayload);
      console.debug('JWT payload: ' + JSON.stringify(payload));
      //console.debug('Org in payload: ' + JSON.stringify(payload['org']));
      return payload['sub'];
    }

    /*
    * If your code need to extract the sourceUserId in access token, you can use this method
    */
    function parseSourceUserIdClaimInJwt(token: string): string | undefined {
        try {
            // Split the token into its three parts
            const base64Url = token.split('.')[1];
            
            // Convert from base64url to base64
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            
            // Decode the base64 string and handle URI encoding
            const jsonPayload = decodeURIComponent(
                window.atob(base64)
                    .split('')
                    .map(function(c) {
                        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                    })
                    .join('')
            );

            // Parse the JSON payload
            const payload = JSON.parse(jsonPayload);
            console.debug('JWT payload: ' + JSON.stringify(payload));
            
            // Find the sourceUserId in the federate array
            if (payload.federate && Array.isArray(payload.federate)) {
                const sourceUser = payload.federate.find(
                    (item: any) => item.name === 'sourceUserId'
                );
                return sourceUser ? sourceUser.value : undefined;
            }
            
            return undefined;
        } catch (error) {
            console.error('Error parsing JWT:', error);
            return undefined;
        }
    }

    /*
    * If you need to call the post /logout, and your IDP is federated with an SAML IDP, then you need to transfer back the samlSessionIndex
    * to logout the federated SAML IDP through it Single Sign Out endpoint
    *
    */
    function parseSamlSessionIndexClaimInJwt(token: string): string | undefined {
        try {
            // Split the token into its three parts
            const base64Url = token.split('.')[1];
            
            // Convert from base64url to base64
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            
            // Decode the base64 string and handle URI encoding
            const jsonPayload = decodeURIComponent(
                window.atob(base64)
                    .split('')
                    .map(function(c) {
                        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                    })
                    .join('')
            );

            // Parse the JSON payload
            const payload = JSON.parse(jsonPayload);
            console.debug('JWT payload: ' + JSON.stringify(payload));
            
            // Find the samlSessionIndex in the federate array
            if (payload.federate && Array.isArray(payload.federate)) {
                const sourceUser = payload.federate.find(
                    (item: any) => item.name === 'samlSessionIndex'
                );
                return sourceUser ? sourceUser.value : undefined;
            }
            
            return undefined;
        } catch (error) {
            console.error('Error parsing JWT:', error);
            return undefined;
        }
    }

    const i18nLocaleStore = useI18nLocaleStore();
    const localeOptions = ref(i18nLocaleStore.localeOptions);
    const locale = ref(i18nLocaleStore.locale);
    const { t } = useMultiLangs();

    const leftDrawerOpen = ref(false);
    const account = ref(parseSubClaimInJwt(oidc.accessToken));
    const sourceUserId = ref(parseSourceUserIdClaimInJwt(oidc.accessToken));
    const samlSessionIndex = ref(parseSamlSessionIndexClaimInJwt(oidc.accessToken));

    function logout() {
      Util.promptConfirm(
        $q,
        t('dialog_logout_title'),
        t('dialog_logout_content'),
        () => {
          SixIamClientService.logout(account.value, samlSessionIndex.value);
        },
        undefined,
        t('dialog_logout_confirm_btn'),
        t('dialog_logout_cancel_btn')
      );
    }

    function openUrl(link: string) {
      return '///' + link;
    }

    function localeUpdated() {
      const store = useI18nLocaleStore();
      store.setLocale(locale);
    }

    return {
      navbarTitle: t('navbar_product_name'),
      sideMenuPwd: t('side_menu_pwd'),
      sideMenuSecuritySetting: t('side_menu_security_setting'),
      sideMenuApiDoc: t('side_menu_api_doc'),
      sideMenuHelpCenter: t('side_menu_help_center'),
      sideMenuAbout: t('side_menu_about'),
      sideMenuVersion: t('side_menu_version'),
      sideMenuLogout: t('side_menu_logout'),

      locale,
      localeOptions,
      leftDrawerOpen,
      logout,
      external: true,
      openUrl,
      appIconUrl: Config.appIconUrl,
       resetPwdUrl:
        Config.oauthServer +
        Config.resetPwdURL +
        '?app=' +
        encodeURIComponent(btoa(Config.oauthClientId)) + '&locale=' + locale.value,

      securitySettingUrl:
        Config.oauthServer +
        Config.securitySettingURL +
        '?app=' +
        encodeURIComponent(btoa(Config.oauthClientId)) + '&locale=' + locale.value,
      account,
      sourceUserId,
      samlSessionIndex,
      localeUpdated,
      toggleLeftDrawer() {
        leftDrawerOpen.value = !leftDrawerOpen.value;
      },
    };
  },
});
</script>
