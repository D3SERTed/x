__d("polarisUpdateOneTapLoginNoncesFromResponse", ["PolarisLoginLogger", "PolarisOneTapLogin", "PolarisTrustedDevicesUtils", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        r("isStringNullOrEmpty")(t.trustedDeviceNonce) || (o("PolarisTrustedDevicesUtils").addTrustedDevicesNonce(e, t.trustedDeviceNonce), o("PolarisLoginLogger").logLoginEvent({
            event_name: "one_tap_trusted_device_login_success_updated_nonce",
            login_type: "trusted_device_based_login"
        })), r("isStringNullOrEmpty")(t.login_nonce) || (o("PolarisOneTapLogin").updateLoginNonce(e, t.login_nonce), o("PolarisLoginLogger").logLoginEvent({
            event_name: "one_tap_login_login_success_updated_nonce",
            login_type: "device_based_login"
        }))
    }
    l.default = e
}), 98)