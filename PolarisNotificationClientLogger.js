__d("PolarisNotificationClientLogger", ["FBLogger", "IgPushTokenRegistrationFalcoEvent", "PolarisDeviceOrMachineId", "PolarisLogger", "PolarisMachineID", "PolarisPigeonLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            REGISTRATION_INITIATED: "registration_initiated",
            REGISTRATION_RESULT_RECEIVED: "registration_result_received",
            TOKEN_REQUESTED: "token_requested",
            TOKEN_RESULT_RECEIVED: "token_result_received"
        },
        s = {
            FAILURE: "failure",
            SUCCESS: "success"
        },
        u = {
            ANDROID_LITE_FCM: "android_lite_fcm",
            ANDROID_LITE_GCM: "android_lite_gcm",
            WEB: "web",
            WEB_ENCRYPTED: "web_encrypted",
            WEB_VAPID: "web_vapid"
        };

    function c(e, t) {
        o("PolarisLogger").logPigeonEvent(o("PolarisPigeonLogger").createEvent("instagram_web_client_events", babelHelpers.extends({
            event_name: e,
            mid: o("PolarisMachineID").getMID()
        }, o("PolarisLogger").getExtra(t))))
    }

    function d(e, t, n) {
        o("PolarisLogger").logPigeonEvent(o("PolarisPigeonLogger").createEvent("instagram_web_client_events", babelHelpers.extends({
            errorMessage: t == null ? void 0 : t.message,
            event_name: e,
            mid: o("PolarisMachineID").getMID(),
            name: t == null ? void 0 : t.name,
            stack: t == null ? void 0 : t.stack
        }, o("PolarisLogger").getExtra(n)))), t ? r("FBLogger")("ig_web").catching(t) : r("FBLogger")("ig_web").mustfix("Got notification error without error data")
    }

    function m(e, t, n, a) {
        a === void 0 && (a = null), r("IgPushTokenRegistrationFalcoEvent").log(function() {
            return {
                device_id: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                device_type: n,
                error: a,
                error_class: null,
                event: e,
                result: t
            }
        })
    }
    l.PushTokenRegistrationEvent = e, l.PushTokenRegistrationStatus = s, l.PushTokenDeviceType = u, l.logNotificationEvent = c, l.logNotificationErrorEvent = d, l.logPushTokenRegistrationEvent = m
}), 98)