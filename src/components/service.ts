import { QVueGlobals } from 'quasar';

export class Util {
  static convertBooleanToText(b: string | boolean) {
    if (b == true || b == 'true') {
      return 'Yes';
    } else {
      return 'No';
    }
  }

  static notifyInfo(
    $q: QVueGlobals,
    message: string,
    pos?:
      | 'top-left'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-right'
      | 'top'
      | 'bottom'
      | 'left'
      | 'right'
      | 'center'
      | undefined
  ) {
    //const $q = useQuasar()
    return $q.notify({
      type: 'info',
      position: pos ? pos : 'top',
      color: 'secondary',
      message: message,
    });
  }

  static notifyOk(
    $q: QVueGlobals,
    message: string,
    pos?:
      | 'top-left'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-right'
      | 'top'
      | 'bottom'
      | 'left'
      | 'right'
      | 'center'
      | undefined
  ) {
    //const $q = useQuasar()
    return $q.notify({
      type: 'positive',
      position: pos ? pos : 'top',
      message: message,
    });
  }

  static notifyError(
    $q: QVueGlobals,
    message: string,
    timeout?: number,
    pos?:
      | 'top-left'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-right'
      | 'top'
      | 'bottom'
      | 'left'
      | 'right'
      | 'center'
      | undefined
  ) {
    //const $q = useQuasar()
    return $q.notify({
      type: 'negative',
      position: pos ? pos : 'top',
      message: message,
      timeout: timeout
    });
  }

  static notifyOnGoing(
    $q: QVueGlobals,
    message: string,
    pos?:
      | 'top-left'
      | 'top-right'
      | 'bottom-left'
      | 'bottom-right'
      | 'top'
      | 'bottom'
      | 'left'
      | 'right'
      | 'center'
      | undefined,
    timeout?: number
  ) {
    //const $q = useQuasar()
    return $q.notify({
      type: 'ongoing',
      //spinner: true,
      //spinner: QSpinnerGears,
      color: 'secondary',
      timeout: timeout ? timeout : 30000,
      position: pos ? pos : 'bottom',
      message: message,
    });
  }

  // static isInRows(rows: Ref<Role[] | Group[] | User[] | Permission[] | Application[] | Client[]>, instance: Role | Group | User | Permission | Application | Client) {
  //   if (!rows.value) return false
  //   for (let i = 0; i < rows.value.length; i++) {
  //     if (rows.value[i].id == instance.id) return true
  //   }
  //   return false;
  // }

  // static removeFromRows(rows: Ref<Role[] | Group[] | User[] | Permission[] | Application[] | Client[]>, instance: Role | Group | User | Permission | Application | Client) {
  //   for (let i = 0; i < rows.value.length; i++) {
  //     if (rows.value[i].id == instance.id) {
  //       rows.value.splice(i, 1)
  //       return
  //     }
  //   }
  // }

  static promptDialog(
    $q: QVueGlobals,
    title: string,
    msg: string,
    okBtn?: string,
    cancelBtn?: string
  ) {
    $q.dialog({
      title: title,
      message: msg,
      ok: okBtn ? okBtn : 'Ok',
      cancel: cancelBtn ? cancelBtn : 'Cancel',
      persistent: true,
    })
      .onOk(() => {
        // console.log('>>>> Ok')
      })
      .onCancel(() => {
        // console.log('>>>> Cancel')
      })
      .onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      });
  }

  static promptConfirm(
    $q: QVueGlobals,
    title: string,
    msg: string,
    confirm: () => void,
    cancel?: () => void,
    okBtn?: string,
    cancelBtn?: string
  ) {
    $q.dialog({
      title: title,
      message: msg,
      ok: okBtn ? okBtn : 'Confirm',
      cancel: cancelBtn ? cancelBtn : 'Cancel',
      persistent: true,
    })
      .onOk(() => {
        if (confirm) {
          confirm();
        }
      })
      .onCancel(() => {
        if (cancel) {
          cancel();
        }
      })
      .onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      });
  }

  static promptPresetEntityDialog($q: QVueGlobals, entity: string) {
    $q.dialog({
      title: 'No Ops',
      message: 'This is a preset ' + entity,
      ok: 'Ok',
      cancel: 'Cancel',
      persistent: true,
    })
      .onOk(() => {
        // console.log('>>>> Ok')
      })
      .onCancel(() => {
        // console.log('>>>> Cancel')
      })
      .onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      });
  }

  static promptSharedEntityDialog($q: QVueGlobals, entity: string) {
    $q.dialog({
      title: 'No Ops',
      message: 'This is a shared ' + entity,
      ok: 'Ok',
      cancel: 'Cancel',
      persistent: true,
    })
      .onOk(() => {
        // console.log('>>>> Ok')
      })
      .onCancel(() => {
        // console.log('>>>> Cancel')
      })
      .onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      });
  }

  static promptRemoveEntityDialog(
    $q: QVueGlobals,
    title: string,
    msg: string,
    confirm: () => void
  ) {
    $q.dialog({
      title: title,
      message: msg,
      ok: 'Confirm',
      cancel: 'Cancel',
      persistent: true,
    })
      .onOk(() => {
        confirm();
      })
      .onCancel(() => {
        // console.log('>>>> Cancel')
      })
      .onDismiss(() => {
        // console.log('I am triggered on both OK and Cancel')
      });
  }
}
