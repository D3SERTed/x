__d("polarisUpdateFBLoginNoncesFromResponse", ["PolarisLoginLogger", "PolarisOneTapLogin", "PolarisTrustedDevicesUtils", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e.userId != null) {
            var t = e.userId;
            r("isStringNullOrEmpty")(e.trustedDeviceNonce) || (o("PolarisTrustedDevicesUtils").addTrustedDevicesNonce(t, e.trustedDeviceNonce), o("PolarisLoginLogger").logLoginEvent({
                event_name: "fb_login_trusted_device_success_updated_nonce",
                login_type: "trusted_device_based_login"
            })), r("isStringNullOrEmpty")(e.loginNonce) || (o("PolarisOneTapLogin").updateLoginNonce(t, e.loginNonce), o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_login_login_success_updated_nonce",
                login_type: "device_based_login"
            }))
        }
    }
    l.default = e
}), 98)