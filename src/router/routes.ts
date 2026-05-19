import { RouteRecordRaw } from 'vue-router';
import { oidc } from 'src/boot/oidc';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    meta: {
      authName: oidc.authName,
    },
    children: [
      {
        path: '/wifi',
        component: () => import('pages/wifi/WifiTabs.vue'),
        meta: {
          authName: oidc.authName,
        },
        children: [
          {
            path: 'bindDevice',
            component: () => import('pages/wifi/BindDevice.vue'),
            meta: {
              authName: undefined,
            }
          },
          {
            path: 'myDevice',
            component: () => import('pages/wifi/MyDevice.vue'),
          }
        ],
      },
      // {
      //   path: '/wifi',
      //   component: () => import('pages/wifi/WifiDevice.vue'),
      //   meta: {
      //     authName: oidc.authName,
      //   },
      //   children: [
      //     {
      //       path: 'basic',
      //       component: () => import('pages/wifi/WifiDevice.vue'),
      //     },
      //   ],
      // },
      {
        path: '/zigbee',
        component: () => import('pages/zigbee/ZigbeeDevice.vue'),
        meta: {
          authName: oidc.authName,
        },
        children: [
          {
            path: 'basic',
            component: () => import('pages/zigbee/ZigbeeDevice.vue'),
          },
        ],
      }, {
        path: '/ble',
        component: () => import('pages/ble/BleDevice.vue'),
        meta: {
          authName: oidc.authName,
        },
        children: [
          {
            path: 'basic',
            component: () => import('pages/ble/BleDevice.vue'),
          },
        ],
      }
    ],
  },
  // {
  //   path: '/wifi/bindDevice',
  //   component: () => import('pages/wifi/BindDevice.vue'),
  // },
  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
