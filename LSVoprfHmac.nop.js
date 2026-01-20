__d("LSVoprfHmac.nop", ["ACSCipherSuiteModule", "ACSTokenHmacUtil", "Promise", "XPlatReactTextEncoder", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, r, a, i) {
            var l = o("ACSCipherSuiteModule").getACSCipherSuiteByValue(o("ACSCipherSuiteModule").VOPRF_RISTRETTO_HMACSHA512.value);
            if (!l) return (e || (e = n("Promise"))).resolve([void 0]);
            var s = yield o("ACSTokenHmacUtil").hmac(l.macAlgorithm, new Uint8Array(i).slice(), new(o("XPlatReactTextEncoder")).TextEncoder().encode(a));
            return (e || (e = n("Promise"))).resolve([s.buffer])
        });

        function r(e, n, r, o) {
            return t.apply(this, arguments)
        }
        return r
    })();
    s.__nop_name__ = "LSVoprfHmac", l.default = s
}), 98)