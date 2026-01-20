__d("PolarisMultiSignupTypes", ["FBLogger", "keyMirror", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("keyMirror")({
            acceptTerms: null,
            accountPrivacy: null,
            birthday: null,
            captcha: null,
            email: null,
            emailConfirmation: null,
            name: null,
            phone: null,
            twofac: null,
            username: null
        });

    function c() {
        return u.phone
    }

    function d(e) {
        return e == null || u[e] == null ? c() : u[e]
    }
    var m = r("keyMirror")({
        accountPrivacySelected: null,
        birthday: null,
        captchaToken: null,
        email: null,
        emailConfirmationCode: null,
        fullName: null,
        password: null,
        phone: null,
        twofac: null,
        username: null
    });

    function p(e) {
        return e == null || m[e] == null ? (r("FBLogger")("ig_web").mustfix("invalid multi step field name: " + String(e)), null) : m[e]
    }
    var _ = r("keyMirror")({
        email: null,
        phone: null
    });
    l.STEP = u, l.getFirstStep = c, l.getStepFromString = d, l.FIELD_NAME = m, l.getFieldNameFromString = p, l.CONTACT_POINT_TYPE = _
}), 98)