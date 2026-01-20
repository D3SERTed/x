__d("polarisUpdateTwoFactorLoginNoncesFromResponse", ["PolarisOneTapLogin", "PolarisTrustedDevicesUtils", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.loginNonce,
            n = e.trustedDeviceNonce,
            a = e.userId;
        a != null && (r("isStringNullOrEmpty")(n) || o("PolarisTrustedDevicesUtils").addTrustedDevicesNonce(a, n), r("isStringNullOrEmpty")(t) || o("PolarisOneTapLogin").updateLoginNonce(a, t))
    }
    l.default = e
}), 98)