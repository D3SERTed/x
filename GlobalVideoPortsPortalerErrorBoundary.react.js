__d("GlobalVideoPortsPortalerErrorBoundary.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    errorRaw: null
                }, t.suppressReactDefaultErrorLoggingIUnderstandThisWillMakeBugsHarderToFindAndFix = !0, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e), t.getDerivedStateFromError = function(t) {
                return {
                    errorRaw: t
                }
            };
            var n = t.prototype;
            return n.componentDidCatch = function(t, n) {
                var e = this.props.onError;
                e != null && e(t)
            }, n.render = function() {
                var e = this.props,
                    t = e.children,
                    n = e.fallback,
                    r = this.state.errorRaw;
                return r != null ? typeof n == "function" ? n(t) : n : t
            }, t
        })(s.PureComponent);
    l.default = u
}), 98)