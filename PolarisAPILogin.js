__d("PolarisAPILogin", ["PolarisEncryptionHelper", "PolarisInstapi", "PolarisPasswordEncryptionLogger", "asyncToGeneratorRuntime", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r, o, a, i, l, u) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, a, i, l, s, u, c) {
            i === void 0 && (i = null), l === void 0 && (l = null), u === void 0 && (u = -1), c === void 0 && (c = !1);
            var d = {
                    requestUUID: r("uuidv4")()
                },
                m = babelHelpers.extends({}, yield o("PolarisEncryptionHelper").getEncryptedParam("password", t, d), {
                    caaF2DebugGroup: u,
                    isPrivacyPortalReq: c,
                    loginAttemptSubmissionCount: s,
                    optIntoOneTap: a,
                    queryParams: n,
                    stopDeletionNonce: i,
                    trustedDeviceRecords: l,
                    username: e
                });
            return o("PolarisPasswordEncryptionLogger").logEncryptedPayloadSend("/api/v1/web/accounts/login/ajax/", m, d), o("PolarisInstapi").apiPost("/api/v1/web/accounts/login/ajax/", {
                body: m
            }).then(function(e) {
                return e.data
            })
        }), s.apply(this, arguments)
    }
    l.login = e
}), 98)