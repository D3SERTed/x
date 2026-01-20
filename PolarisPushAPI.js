__d("PolarisPushAPI", ["PolarisInstapi", "PolarisNotificationClientLogger", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, r, a) {
        var i;
        (i = o("PolarisNotificationClientLogger")).logNotificationEvent("register_push_client_attempt", {
            deviceType: r
        }), i.logPushTokenRegistrationEvent(i.PushTokenRegistrationEvent.REGISTRATION_INITIATED, i.PushTokenRegistrationStatus.SUCCESS, r);
        var l = babelHelpers.extends({
                device_token: t,
                device_type: r
            }, a),
            s = o("PolarisInstapi").apiPost("/api/v1/web/push/register/", {
                body: l
            });
        return s.then(function(t) {
            var a;
            return (a = o("PolarisNotificationClientLogger")).logNotificationEvent("register_push_client_success", {
                deviceType: r
            }), a.logPushTokenRegistrationEvent(a.PushTokenRegistrationEvent.REGISTRATION_RESULT_RECEIVED, a.PushTokenRegistrationStatus.SUCCESS, r), (e || (e = n("Promise"))).resolve(t)
        }).catch(function(t) {
            var a;
            return (a = o("PolarisNotificationClientLogger")).logNotificationErrorEvent("register_push_client_failed", t, {
                deviceType: r
            }), a.logPushTokenRegistrationEvent(a.PushTokenRegistrationEvent.REGISTRATION_RESULT_RECEIVED, a.PushTokenRegistrationStatus.FAILURE, r, t.message), (e || (e = n("Promise"))).reject(t)
        })
    }
    l.PUSH_DEVICE = o("PolarisNotificationClientLogger").PushTokenDeviceType, l.registerPushClient = s
}), 98)