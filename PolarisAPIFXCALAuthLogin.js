__d("PolarisAPIFXCALAuthLogin", ["PolarisEncryptionHelper", "PolarisInstapi", "asyncToGeneratorRuntime", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, a) {
            var i = {
                    requestUUID: r("uuidv4")()
                },
                l = babelHelpers.extends({}, yield o("PolarisEncryptionHelper").getEncryptedParam("password", t, i), {
                    etoken: a,
                    username: e
                });
            return o("PolarisInstapi").apiPost("/api/v1/web/fxcal/auth/login/ajax/", {
                body: l
            }).then(function(e) {
                return e.data
            })
        }), s.apply(this, arguments)
    }
    l.fxcalAuthLogin = e
}), 98)