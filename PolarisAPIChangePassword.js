__d("PolarisAPIChangePassword", ["PolarisEncryptionHelper", "PolarisInstapi", "PolarisPasswordEncryptionLogger", "Promise", "asyncToGeneratorRuntime", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t, n) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i) {
            var l = {
                    requestUUID: r("uuidv4")()
                },
                s = yield(e || (e = n("Promise"))).all([o("PolarisEncryptionHelper").getEncryptedParam("old_password", t, l), o("PolarisEncryptionHelper").getEncryptedParam("new_password1", a, l), o("PolarisEncryptionHelper").getEncryptedParam("new_password2", i, l)]), u = s[0], c = s[1], d = s[2], m = babelHelpers.extends({}, u, c, d);
            return o("PolarisPasswordEncryptionLogger").logEncryptedPayloadSend("/api/v1/web/accounts/password/change/", m, l), o("PolarisInstapi").apiPost("/api/v1/web/accounts/password/change/", {
                body: m
            }).then(function(e) {
                return e.data
            })
        }), u.apply(this, arguments)
    }
    l.changePassword = s
}), 98)