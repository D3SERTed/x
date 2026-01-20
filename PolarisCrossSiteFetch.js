__d("PolarisCrossSiteFetch", ["asyncToGeneratorRuntime", "cometAsyncFetch"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            t === void 0 && (t = "GET");
            var n = yield r("cometAsyncFetch")(e, {
                data: {},
                getFullPayload: !0,
                method: t,
                retryCount: 2,
                skipAsyncParams: !0,
                skipCustomHeaders: !0,
                withCredentials: !0
            });
            return n
        }), s.apply(this, arguments)
    }
    l.fetchCrossSite = e
}), 98)