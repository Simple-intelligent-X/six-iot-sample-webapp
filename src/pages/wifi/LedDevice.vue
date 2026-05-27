<template>
  <div style="margin:8px;">
  <q-btn dense no-caps icon="arrow_back" :label="textBack" color="secondary" @click="back" />
</div>

<div>
  <q-page class="flex flex-center">
    <q-card class="control-card q-pa-lg shadow-10">
      <q-card-section class="text-center">
        <div class="text-h4 q-mb-md text-primary">LED Control Panel</div>
        <!-- Connection Status -->
        <q-badge :color="connectionStatus.color" class="q-mb-lg">
          <q-icon :name="connectionStatus.icon" class="q-mr-xs" />
          {{ connectionStatus.text }}
        </q-badge>
        
        <!-- LED Visual Indicator (Centered and Large) -->
        <div class="q-my-xl flex flex-center">
          <q-icon
            name="light_mode"
            size="128px"
            :color="ledOn && isConnected ? 'red-9' : 'grey-5'"
            class="led-indicator"
            :class="{'glow': ledOn}"
          />
        </div>
        <!-- LED Status Card -->
        <q-card bordered class="status-card q-mb-lg">
          <q-card-section>
            <div class="row items-center justify-between">
              <div class="col">
                <div class="text-subtitle2"><span>
                  Power
                </span></div>
                <div class="text-h8" :class="`text-${ledStatus.color}`">
                  <q-icon 
                          :name="ledStatus.icon"  
                          :color="ledStatus.color"
                        />
                </div>
                <div class="text-h6" :class="`text-${ledStatus.color}`">
                  {{ ledStatus.text }}
                </div>
              </div>
            </div>
          </q-card-section>
          <q-separator />
          <q-card-section>
            <div class="row items-center justify-between">
              <div class="col">
                <div class="text-subtitle1">LED</div>
                <div class="text-caption text-grey">Device: {{ deviceId }}</div>
              </div>
              
            </div>
          </q-card-section>
        </q-card>
        
        <!-- Control Buttons :disable="!isConnected || ledOn" -->
        <div class="row q-gutter-md justify-center">
          <q-btn 
            label="Turn On" 
            color="red-9" 
            icon="power" 
            @click="turnOnLed"
            class="control-btn"
          />
          <!-- :disable="!isConnected || !ledOn" -->
          <q-btn 
            label="Turn Off" 
            color="black" 
            icon="power_off" 
            @click="turnOffLed"
            class="control-btn"
          />
        </div>
      </q-card-section>
      
      <!-- Last Update -->
      <q-card-actions class="text-caption text-grey text-center" vertical>
        <div>Last update: {{ lastUpdate || 'Never' }}</div>
      </q-card-actions>
    </q-card>
  </q-page>
</div>
</template>

<script lang="ts">
import { defineComponent, onBeforeUnmount, onMounted, ref, computed } from 'vue';
import { oidc } from 'src/boot/oidc'
import { useMQTT } from 'mqtt-vue-hook'
import { Config } from 'src/config'
import { useMultiLangs } from 'components/langs';
const mqttHook = useMQTT()

export default defineComponent({

  emit: [
    'update:modelBackValue',
  ],

  setup(props, { emit }) {

    const { t } = useMultiLangs();


    // Device info (replace with your actual device ID)
    const deviceId = Config.deviceGuid;

      // LED state
      const ledOn = ref(false);
      const isConnected = ref(true);
      const lastUpdate: any = ref(null);

      // Computed properties
      const connectionStatus = computed(() => {
        return isConnected.value 
          ? { text: 'Connected', color: 'green-9', icon: 'wifi' }
          : { text: 'Disconnected', color: 'gray-5', icon: 'wifi_off' };
      });

      const ledStatus = computed(() => {
        if (!isConnected.value) {
          return { text: 'Offline', color: 'gray-5', icon: 'help_outline' };
        }
        return ledOn.value 
          ? { text: 'ON', color: 'red-9', icon: 'flash_on' }
          : { text: 'OFF', color: 'gray-5', icon: 'flash_off' };
      });

    function turnOnLed() {
      mqttHook.publish(Config.productId + '/' + Config.deviceGuid + '/shadow/update', '{ "state" : { "desired": { "light": "on" } } }', 1);
    }

    function turnOffLed() {
      mqttHook.publish(Config.productId + '/' + Config.deviceGuid + '/shadow/update', '{ "state" : { "desired": { "light": "off" } } }', 1);
    }

    function readShadow() {
      console.log('Read shadow');
      mqttHook.publish(Config.productId + '/' + Config.deviceGuid + '/shadow/get', '{}', 1);
    }

    function createConnection() {
      //$mqtt.username('abcdef');
      //$mqtt.password(oidc.accessToken);
      const { protocol, host, port, endpoint, ...options } = Config.mqtt_connection;
      const connectUrl = '${protocol}://${host}:${port}${endpoint}'
        .replace('${protocol}', protocol)
        .replace('${host}', host)
        .replace('${port}', port + '')
        .replace('${endpoint}', endpoint);

      mqttHook.connect(connectUrl, {
        clean: false,
        keepalive: 60,
        clientId: Config.userGuid,
        connectTimeout: 4000,
        username: Config.userGuid,
        password: oidc.accessToken
      })

      mqttHook.registerEvent(
        'on-connect', // mqtt status: on-connect, on-reconnect, on-disconnect, on-connect-fail
        (topic: string, message: string) => {
          console.log('MQTT connected: ' + topic + ', message: ' + message);
          subcribeShadow();
        },
        Config.userGuid + '_connect',
      )

      mqttHook.registerEvent(
            Config.productId + '/' + Config.deviceGuid + '/shadow/get/accepted',
            (topic: string, message: any) => {
              // This will handle all incoming messages
              const messageString = new TextDecoder().decode(message);
              console.log('General message handler:', topic, messageString);
              // If it's JSON, you can parse it
              try {
                const jsonData:any = JSON.parse(messageString);
                console.log('Parsed JSON:', jsonData);
                if(jsonData?.state?.reported?.status) {
                  if(jsonData?.state?.reported?.status == 'Online') {
                    isConnected.value = true;
                  } else {
                    isConnected.value = false;
                  }
                }
                
                if(jsonData?.state?.reported?.light == 'on') {
                  ledOn.value = true;
                } else {
                  ledOn.value = false;
                }
                lastUpdate.value = jsonData.updateAt;
              } catch (e) {
                console.log('Message is not JSON:', messageString);
              }
            },
            Config.userGuid + '_message'
      );

      mqttHook.registerEvent(
            Config.productId + '/' + Config.deviceGuid + '/shadow/update/accepted',
            (topic: string, message: any) => {
              // This will handle all incoming messages
              const messageString = new TextDecoder().decode(message);
              console.log('General message handler:', topic, messageString);
              // If it's JSON, you can parse it
              try {
                const jsonData:any = JSON.parse(messageString);
                console.log('Parsed JSON:', jsonData);
                if(jsonData?.state?.reported?.status) {
                  if(jsonData?.state?.reported?.status == 'Online') {
                      isConnected.value = true;
                  } else {
                      isConnected.value = false;
                  }
                }
                
                if(jsonData?.state?.reported?.light == 'on') {
                  ledOn.value = true;
                } else {
                  ledOn.value = false;
                }
                lastUpdate.value = jsonData.updateAt;
              } catch (e) {
                console.log('Message is not JSON:', messageString);
              }
            },
            Config.userGuid + '_message'
      );
    };

    function subcribeShadow() {
      const getAcceptedTopic = Config.productId + '/' + Config.deviceGuid + '/shadow/get/accepted';
      const updateAcceptedTopic = Config.productId + '/' + Config.deviceGuid + '/shadow/update/accepted';
      try {
      // Correct subscribe usage with all parameters
        mqttHook.subscribe(
          [getAcceptedTopic, updateAcceptedTopic], // topicArray
          1, // qos (0, 1, or 2)
          undefined, // subscribe options
          (err, granted) => {
            if (err) {
              console.error('Subscription error:', err);
              return;
            }
            granted.forEach(({ topic, qos }) => {
              console.log(`Subscribed to ${topic} with QoS ${qos}`);
            });
          }
        );
        console.log('Shadow topic subscription initiated');
      } catch (err) {
        console.error('Failed to subscribe:', err);
      }
      //after subcribe the shadow, we will read the shadow status once
      readShadow();
    }

    function back() {
      emit('update:modelBackValue', true);
    }

    onMounted(() => {
      createConnection();
    });

    onBeforeUnmount(()=>{
      mqttHook.unRegisterEvent('on-connect', Config.userGuid + '_connect');
      mqttHook.unRegisterEvent(Config.productId + '/' + Config.deviceGuid + '/shadow/get/accepted', Config.userGuid + '_message');
      mqttHook.unRegisterEvent(Config.productId + '/' + Config.deviceGuid + '/shadow/update/accepted', Config.userGuid + '_message');
      mqttHook.disconnect();
    });

    return {
      textBack: t('back'),
      deviceId,
      connectionStatus,
      ledStatus,
      isConnected,
      ledOn,
      lastUpdate,
      turnOnLed,
      turnOffLed,
      back
    };
  },
});
</script>

<style scoped>
.bg-gradient {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

.control-card {
  width: 100%;
  max-width: 500px;
  border-radius: 16px;
  background: white;
}

.status-card {
  transition: all 0.3s ease;
  border-radius: 12px;
}

.control-btn {
  min-width: 120px;
  font-weight: bold;
}

.led-indicator {
  transition: all 0.3s ease;
  filter: drop-shadow(0 0 8px rgba(0,0,0,0.1));
}

.led-indicator.glow {
  filter: drop-shadow(0 0 12px rgba(255,235,59,0.7));
  animation: pulse 1.5s infinite alternate;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0.8;
  }
}
</style>
