<template>
  <div style="margin:8px;padding:8px 8px 0 8px;background-color: rgb(225, 229, 229);">
    Zigbee
    <div style="padding-top:8px;padding-bottom:8px;">
      <div></div>
    </div>
  </div>
  <!-- <div style="margin:8px;">
    <q-btn dense no-caps color="secondary" class="q-mr-sm" label="远程打开LED" @click="turnOnLed" />
    <q-btn dense no-caps color="secondary" class="q-mr-sm" label="远程关闭LED" @click="turnOffLed" />
  </div> -->
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
//const mqtt = require('mqtt');
// import { oidc } from 'src/boot/oidc'
// import { Config } from 'src/config'
//import * as mqtt from 'mqtt'


export default defineComponent({
  props: {
  },

  setup() {

    // const connecting = ref(false);
    // function handleOnReConnect() {
    //   //
    // };

    function turnOnLed() {
      //mqttHook.publish('/topic/qos0', '{ "light": "on" }', 0);
    }

    function turnOffLed() {
      //mqttHook.publish('/topic/qos0', '{ "light": "off" }', 0);
    }

    function createConnection() {
      // try {
      //   connecting.value = true;
      //   Config.mqtt_connection.password = oidc.accessToken;
      //   const { protocol, host, port, endpoint, ...options } = Config.mqtt_connection;
      //   const connectUrl = '${protocol}://${host}:${port}${endpoint}'
      //     .replace('${protocol}', protocol)
      //     .replace('${host}', host)
      //     .replace('${port}', port + '')
      //     .replace('${endpoint}', endpoint);

      //   alert(connectUrl);
      //   const client: mqtt.MqttClient = mqtt.connect(connectUrl, options);
      //   if (client.on != null) {
      //     client.on('connect', () => {
      //       connecting.value = false;
      //       console.log('Connection succeeded!');
      //     });
      //     client.on('reconnect', handleOnReConnect);
      //     client.on('error', (error) => {
      //       console.log('Connection failed', error);
      //     });
      //     client.on('message', (topic, message) => {
      //       //this.receiveNews = this.receiveNews.concat(message);
      //       console.log(`Received message ${message} from topic ${topic}`);
      //     });
      //   }
      // } catch (error) {
      //   connecting.value = false;
      //   console.log('mqtt.connect error', error);
      // }
    };

    onMounted(() => {
      createConnection();
    });

    return {
      turnOnLed,
      turnOffLed
    };
  },
});
</script>
