__d("PolarisHomeUtils", ["PolarisAuthActionConstants", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = new Set([(e = o("PolarisAuthActionConstants")).AUTH.none, e.AUTH.fbAccountPicker, e.AUTH.fbLogin, e.AUTH.login, e.AUTH.oneTapLogin, e.AUTH.signup, e.AUTH.fbConnectV2]);

    function u() {
        return r("gkx")("25299") ? {
            gdprRequired: !0,
            tosVersion: "eu"
        } : r("gkx")("25300") ? {
            gdprRequired: !1,
            tosVersion: "kr"
        } : r("gkx")("25301") ? {
            gdprRequired: !1,
            tosVersion: "row"
        } : {
            gdprRequired: !1,
            tosVersion: "default"
        }
    }
    l.HOME_AUTH_TYPES = s, l.getTosVersionAndGdprRequiredForWeb = u
}), 98)