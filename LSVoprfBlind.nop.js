__d("LSVoprfBlind.nop", ["XPlatReactVoprf", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n) {
            var r = yield o("XPlatReactVoprf").loadXPlatReactVoprf(), a = r.voprfInstance, i = a.voprfInfo, l = a.voprfWasm;
            try {
                var s = l.blind(i, new Uint8Array(n));
                return [s.blindedElement.buffer, s.blindingFactor.buffer]
            } catch (e) {
                throw e
            } finally {
                o("XPlatReactVoprf").freeVoprfInstance(a)
            }
        });

        function t(t, n, r) {
            return e.apply(this, arguments)
        }
        return t
    })();
    e.__nop_name__ = "LSVoprfBlind", l.default = e
}), 98)