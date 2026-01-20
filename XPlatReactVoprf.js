__d("XPlatReactVoprf", ["Promise", "WAWasmModuleCache", "asyncToGeneratorRuntime", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("LSVoprfWasm").__setRef("XPlatReactVoprf");

    function u() {
        return c.apply(this, arguments)
    }

    function c() {
        return c = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            var e = yield s.load(), t = e.LSVoprfWasm, n = e.locateFile, r = yield t({
                getWasmModule: function() {
                    return o("WAWasmModuleCache").loadWasmModule(n())
                }
            }), a, i;
            try {
                a = r.createCurveRistretto(), i = r.createVoprfExpTwohashdh(a);
                var l = {
                    voprfInfo: {
                        curvePtr: a,
                        voprfPtr: i
                    },
                    voprfWasm: r
                };
                return {
                    voprfInstance: l
                }
            } catch (e) {
                throw a != null && r.freeCurve(a), i != null && r.freeVoprf(i), e
            }
        }), c.apply(this, arguments)
    }

    function d() {
        return (e || (e = n("Promise"))).resolve(u())
    }

    function m(e) {
        var t = e.voprfInfo,
            n = e.voprfWasm,
            r = t.curvePtr,
            o = t.voprfPtr;
        n.freeCurve(r), n.freeVoprf(o)
    }
    l.loadXPlatReactVoprf = d, l.freeVoprfInstance = m
}), 98)