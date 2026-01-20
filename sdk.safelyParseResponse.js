__d("sdk.safelyParseResponse", ["errorCode", "nullthrows"], function(s, t, n, r, o, a, i, l) {
    "use strict";
    var e = function(t, n, r, o) {
        return u
    };

    function s(t, r, o) {
        r === void 0 && (r = null), o === void 0 && (o = null);
        try {
            return t === null ? u : c("JSON", "parse", !1, n("nullthrows")(t))
        } catch (n) {
            return e(n, t, r, o)
        }
    }
    var u = {
        error: {
            code: 1,
            error_subcode: 1357046,
            message: "Received Invalid JSON reply.",
            type: "http"
        }
    };
    s.ERROR = u, s.setErrorHandler = function(t) {
        e = t
    }, t = s, i.default = t
}, 98)