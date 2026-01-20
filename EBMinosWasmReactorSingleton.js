__d("EBMinosWasmReactorSingleton", ["EBGetMinosWasm", "WAWasmReactor", "asyncToGeneratorRuntime", "memoizeWithArgs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "Minos_REPL",
        s = r("memoizeWithArgs")(function() {
            return o("WAWasmReactor").createWasmInstance(o("EBGetMinosWasm").getMinosWasm, e)
        }, function() {
            return "cache"
        }),
        u = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
                var n = e.InputSpec,
                    r = e.ResultSpec,
                    o = e.validateResult,
                    a = yield s();
                return a.createWasmCommand({
                    InputSpec: n,
                    ResultSpec: r,
                    validateResult: o
                })(t)
            });
            return function(n, r) {
                return e.apply(this, arguments)
            }
        })(),
        c = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
                var n = e.InputSpec,
                    r = e.ResultSpec,
                    o = e.validateResult,
                    a = yield s();
                return a.DEPRECATED_createWasmCommand({
                    InputSpec: n,
                    ResultSpec: r,
                    validateResult: o
                })(t)
            });
            return function(n, r) {
                return e.apply(this, arguments)
            }
        })();
    l.minosCommand = u, l.DEPRECATED_minosCommand = c
}), 98)