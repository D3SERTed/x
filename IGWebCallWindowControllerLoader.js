__d("IGWebCallWindowControllerLoader", ["FBLogger", "JSResourceForInteraction", "Promise", "asyncToGeneratorRuntime", "getErrorSafe", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("RTWebCallWindowOpener").__setRef("IGWebCallWindowControllerLoader"),
        u = r("requireDeferred")("ZenonCallWindowController").__setRef("IGWebCallWindowControllerLoader"),
        c = (function(e) {
            function t() {
                return e.apply(this, arguments) || this
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(babelHelpers.wrapNativeSuper(Error)),
        d = (function() {
            function t(e, t) {
                this.$1 = null, this.$2 = e, this.$3 = t
            }
            var o = t.prototype;
            return o.init = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    try {
                        var t = yield(e || (e = n("Promise"))).all([u.load(), s.load()]), o = t[0], a = t[1];
                        this.$1 = new o(this.$2, {
                            callWindowInitializerResource: this.$3,
                            callWindowOpener: new a,
                            uriBuilderResource: r("JSResourceForInteraction")("IGCallUriBuilder").__setRef("IGWebCallWindowControllerLoader")
                        })
                    } catch (e) {
                        r("FBLogger")("rtc_www").catching(r("getErrorSafe")(e)).warn("Failed to initialize call window controller")
                    }
                });

                function o() {
                    return t.apply(this, arguments)
                }
                return o
            })(), o.initCall = function(t) {
                if (this.$1) return this.$1.initCall(t);
                throw new c
            }, t
        })();
    d.ResourceNotReadyError = c, l.default = d
}), 98)