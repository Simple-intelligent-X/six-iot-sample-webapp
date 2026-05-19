<template>
  <div v-if="!inSoftApPage && !inSmartConfigPage && !inBlufiPage">
    <div style="margin:8px;padding:8px 8px 0 8px;background-color: rgb(225, 229, 229);">{{ textBindDeviceTitle }}
      <div style="padding-top:8px;padding-bottom:8px;">
        <div>{{ textBindDevicePrompt }}</div>
      </div>
    </div>
    <div style="margin:8px;">
      <q-btn style="min-width: 200px;" dense no-caps color="secondary" class="q-mr-sm" :label="textBindDeviceSoftAp"
        @click="selSoftApMode" />
      <div style="height: 8px;"></div>
      <q-btn style="min-width: 200px;" dense no-caps color="secondary" class="q-mr-sm" :label="textBindDeviceBlufi"
        @click="selBlufiMode" />
    </div>
  </div>

  <div v-if="inSoftApPage">
    <div style="margin:8px;">
      <q-btn dense no-caps icon="arrow_back" :label="textBack" color="secondary" @click="back" />
    </div>

    <div style="margin:8px;padding:8px 8px 0 8px;background-color: rgb(225, 229, 229);">{{ textSoftApPageTitle }}
      <div style="padding-top:8px;padding-bottom:8px;">
        <div>{{ textSoftApPageStep1 }}</div>
        <div>{{ textSoftApPageStep2 }}</div>
        <div>{{ textSoftApPageStep3 }}</div>
        <div>{{ textSoftApPageStep4 }}</div>
        <div>{{ textSoftApPageStep5 }}</div>
        <div>{{ textSoftApPageStep6 }}</div>
      </div>
    </div>

    <div style="margin:8px;padding:8px 8px 0 8px;border:1px solid rgb(225, 229, 229);">
      <div v-if="scanning">
        <div style="display: flex;align-items: center;justify-content: center;">
          <q-spinner-clock color="secondary" size="2em" />
        </div>
        <div style="display: flex;align-items: center;justify-content: center;margin-top:4px;">
          <span class="text-secondary">{{ textScanningDevice }}</span>
        </div>
      </div>

      <div v-else-if="!deviceBound">
        {{ textSubmitCredentialsTitle }}
        <div style="padding-top:8px;padding-bottom:8px;">
          <q-input outlined dense :label="textSoftApSSID" v-model="softApSSID" placeholder />
          <div style="height:8px;"></div>
          <q-input outlined dense :label="textSoftApPassword" v-model="softApPassword" placeholder />
          <div style="height:8px;"></div>
          <q-btn dense no-caps color="primary" class="q-pl-md q-pr-md" :label="textSubmit"
            @click="submitSoftApCredentials" />
        </div>
      </div>

      <div v-else>
        {{ textBindInfoPrompt }}
        <div style="padding-top:8px;padding-bottom:8px;">
          <div>{{ textBindInfoKeyDeviceGuid }}
            <q-chip outline dense text-color="secondary">
              {{ bindDeviceGlobalUuid }}
            </q-chip>
          </div>
          <div>{{ textBindInfoKeyUserGuid }}
            <q-chip outline dense text-color="secondary">
              {{ bindUserGlobalUuid }}
            </q-chip>
          </div>
          <div>{{ textBindInfoKeyProductName }}
            <q-chip outline dense text-color="secondary">
              {{ bindProductName }}
            </q-chip>
          </div>
        </div>
      </div>

    </div>
  </div>

  <div v-if="inSmartConfigPage">
    <div style="margin:8px;">
      <q-btn dense no-caps icon="arrow_back" :label="textBack" color="secondary" @click="back" />
    </div>

    <div style="margin:8px;padding:8px 8px 0 8px;background-color: rgb(225, 229, 229);">{{ textSmartConfigPageTitle }}
      <div style="padding-top:8px;padding-bottom:8px;">
        <div>{{ textSmartConfigPageStep1 }}</div>
      </div>
    </div>
  </div>

  
  <div v-if="inBlufiPage">
    <div style="margin:8px;">
      <q-btn dense no-caps icon="arrow_back" :label="textBack" color="secondary" @click="back" />
    </div>

    <div style="margin:8px;padding:8px 8px 0 8px;background-color: rgb(225, 229, 229);">{{ textSmartConfigPageTitle }}
      <div style="padding-top:8px;padding-bottom:8px;">
        <div>{{ textBlufiPageStep1 }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue';
import { useMultiLangs } from 'components/langs';
import { Config } from 'src/config';
import { UserService } from 'src/layouts/service';
import { Util } from 'src/components/service';
import { useQuasar } from 'quasar';
import { SoftApService } from 'src/layouts/service';

export default defineComponent({
  props: {
  },

  setup() {

    const { t } = useMultiLangs();
    const $q = useQuasar();

    const inSoftApPage = ref(false);
    const inSmartConfigPage = ref(false);
    const inBlufiPage = ref(false);
    const softApSSID = ref('');
    const softApPassword = ref('');
    const scanning = ref(false);
    const deviceBound = ref(false);
    const bindDeviceGlobalUuid = ref('');
    const bindUserGlobalUuid = ref('');
    const bindProductName = ref('');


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
    });

    function selSoftApMode() {
      inSmartConfigPage.value = false;
      inSoftApPage.value = true;
      scanning.value = true;
      checkProvisionStatus();
    }

    function checkProvisionStatus() {
      const task = () => {
        SoftApService.getProvisionStatus(
          () => {
            scanning.value = false;
            clearInterval(interval)
          },
          () => {
            Util.notifyError($q, t('scanning_softap_device_fail'), 2000);
          }
        )
      };
      const interval = setInterval(task, 5000);
      task();
    }

    function checkBindStatus() {
      scanning.value = true;
      const task = () => {
        SoftApService.getProvisionStatus(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (resp: any) => {
            if (resp.status == 200) {
              Util.notifyOk($q, t('bind_device_success_prompt'));

              if (resp.data) {
                if (resp.data.deviceGuid) {
                  bindDeviceGlobalUuid.value = resp.data.deviceGuid;
                }
                if (resp.data.targetPrincipalGuid) {
                  bindUserGlobalUuid.value = resp.data.targetPrincipalGuid;
                }
                if (resp.data.product && resp.data.product.name) {
                  bindProductName.value = resp.data.product.name;
                }
                if (resp.data.product && resp.data.product.id) {
                  Config.productId = resp.data.product.id;
                }
              }

              clearInterval(interval);
              scanning.value = false;
              deviceBound.value = true;
            }
          },
          () => {
            Util.notifyError($q, t('scanning_softap_device_fail'), 2000);
          }
        )
      };
      const interval = setInterval(task, 5000);
      task();
    }

    function selSmartConfigMode() {
      inSmartConfigPage.value = true;
      inSoftApPage.value = false;
      inBlufiPage.value = false;
    }

    function selBlufiMode() {
      inSmartConfigPage.value = false;
      inSoftApPage.value = false;
      inBlufiPage.value = true;
    }

    function back() {
      inSmartConfigPage.value = false;
      inSoftApPage.value = false;
      inBlufiPage.value = false;
    }

    function submitSoftApCredentials() {
      SoftApService.submitProvisionStatus(softApSSID.value,
        softApPassword.value,
        Config.userGuid ? Config.userGuid : '',
        () => {
          Util.notifyOk($q, t('submit_ap_credentials_succeed'))
          checkBindStatus();
        },
        () => {
          Util.notifyError($q, t('submit_ap_credentials_fail'))
        }
      )
    }

    return {
      textBindDeviceTitle: t('bind_deivce_title'),
      textBindDevicePrompt: t('bind_device_prompt'),
      textBindDeviceSoftAp: t('bind_device_softap'),
      textBindDeviceBlufi: t('bind_device_blufi'),
      textBindDeviceSmartConfig: t('bind_device_smart_config'),
      textSoftApPageTitle: t('softap_page_title'),
      textSoftApPageStep1: t('softap_page_step1'),
      textSoftApPageStep2: t('softap_page_step2'),
      textSoftApPageStep3: t('softap_page_step3'),
      textSoftApPageStep4: t('softap_page_step4'),
      textSoftApPageStep5: t('softap_page_step5'),
      textSoftApPageStep6: t('softap_page_step6'),
      textSmartConfigPageTitle: t('smart_config_page_title'),
      textSmartConfigPageStep1: t('smart_config_page_step1'),
      textBlufiPageStep1: t('blufi_page_step1'),
      textSubmitCredentialsTitle: t('softap_submit_credentials_title'),

      textBindInfoPrompt: t('device_bind_info_prompt'),
      textBindInfoKeyDeviceGuid: t('device_bind_info_key_device_guid'),
      textBindInfoKeyUserGuid: t('device_bind_info_key_user_guid'),
      textBindInfoKeyProductName: t('device_bind_info_key_product_name'),

      textSoftApSSID: t('softap_ssid'),
      textSoftApPassword: t('softap_password'),
      textBack: t('back'),
      textSubmit: t('submit'),
      textScanningDevice: t('scanning_device'),
      textDeviceBindInfoPrompt: t('device_bind_info_prompt'),
      selSoftApMode,
      selSmartConfigMode,
      selBlufiMode,
      inSoftApPage,
      inSmartConfigPage,
      inBlufiPage,
      back,
      softApSSID,
      softApPassword,
      submitSoftApCredentials,
      scanning,
      deviceBound,
      bindDeviceGlobalUuid,
      bindUserGlobalUuid,
      bindProductName,
    };
  },
});
</script>
