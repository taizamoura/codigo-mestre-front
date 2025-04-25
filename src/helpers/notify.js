import { Notify } from 'quasar'

/**
 * It creates a notification with the given message, color, icon, and timeout
 */
function notify(
  message,
  color,
  icon,
  timeout
) {
  Notify.create({
    message,
    timeout,
    color,
    icon,
    position: 'bottom',
  })
}

/**
 * It takes a message, a color, an icon, and a timeout, and then calls the notify function with those
 * parameters
 */
export function notifyPositive(
  message,
  timeout = 3000,
  color = 'positive',
  icon = 'check'
) {
  notify(message, color, icon, timeout)
}

/**
 * It creates a notification with a negative color and an error icon
 */
export function notifyNegative(
  message,
  timeout = 3000,
  color = 'negative',
  icon = 'error'
) {
  notify(message, color, icon, timeout)
}

/**
 * It creates a notification with the given message, color, icon, and timeout
 */
export function notifyInfo(
  message,
  color = 'info',
  icon = 'mdi-information-outline',
  timeout = 3000
) {
  notify(message, color, icon, timeout)
}

/**
 * It creates a notification with the given message, color, icon, and timeout
 */
export function notifyWarning(
  message,
  color = 'warning',
  icon = 'notification_important',
  timeout = 3000
) {
  notify(message, color, icon, timeout)
}