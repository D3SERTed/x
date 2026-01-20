__d("PolarisEncryptionHelper", ["PolarisEncryptionUtils", "PolarisFBBrowserPasswordFormatter", "PolarisPasswordEncryptionLogger", "asyncToGeneratorRuntime", "getErrorSafe", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            if (e !== "") {
                var n = r("uuidv4")(),
                    a = t.requestUUID;
                o("PolarisPasswordEncryptionLogger").logEncryptionAttempt(n, a);
                var i;
                try {
                    var l = u();
                    i = yield o("PolarisEncryptionUtils").encryptAndFormat(e, l), o("PolarisPasswordEncryptionLogger").logEncryptionSuccess(n, a)
                } catch (e) {
                    var s = r("getErrorSafe")(e);
                    o("PolarisPasswordEncryptionLogger").logEncryptionFailure(s)
                }
                return i == null && (i = c(e), o("PolarisPasswordEncryptionLogger").logEncryptionFallback(n, a)), i
            }
        }), s.apply(this, arguments)
    }

    function u() {
        return Math.floor(Date.now() / 1e3).toString()
    }

    function c(e) {
        var t = u();
        return o("PolarisFBBrowserPasswordFormatter").formatPassword(e, t, o("PolarisFBBrowserPasswordFormatter").formatType.PLAINTEXT)
    }

    function d(e, t, n, r) {
        return m.apply(this, arguments)
    }

    function m() {
        return m = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r, o) {
            o === void 0 && (o = "enc_");
            var a = {},
                i = yield e(n, r);
            if (i != null) {
                var l, s = "" + o + t;
                a = (l = {}, l[s] = i, l)
            }
            return Object.freeze(babelHelpers.extends({}, a))
        }), m.apply(this, arguments)
    }
    l.encrypt = e, l.getTimestamp = u, l.formatPlaintextPassword = c, l.getEncryptedParam = d
}), 98)