__d("PolarisIGAnimated.react", ["polarisShouldAnimate", "react", "react-compiler-runtime", "react-spring-wwwig", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["forwardRef"],
        s = ["$1"],
        u, c = u || (u = o("react"));

    function d() {
        o("react-spring-wwwig").Globals.assign({
            skipAnimation: !r("polarisShouldAnimate")()
        })
    }
    d();

    function m(t) {
        var n = o("react-compiler-runtime").c(6),
            r, a;
        n[0] !== t ? (r = t.forwardRef, a = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = r, n[2] = a) : (r = n[1], a = n[2]);
        var i;
        return n[3] !== r || n[4] !== a ? (i = c.jsx(o("react-spring-wwwig").animated.div, babelHelpers.extends({
            ref: r
        }, a)), n[3] = r, n[4] = a, n[5] = i) : i = n[5], i
    }
    var p = (function(e) {
        function t() {
            return e.apply(this, arguments) || this
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.render = function() {
            r("vulture")("WGnT511ErHqp-2RA3EJ8Ig28EsY="), r("vulture")("V0fY71luh2mySymaEPnBuhIFuk0=");
            var e = this.props,
                t = e.$1,
                n = babelHelpers.objectWithoutPropertiesLoose(e, s),
                a = o("react-spring-wwwig").animated(t);
            return c.jsx(a, babelHelpers.extends({}, n))
        }, t
    })(c.Component);
    p.div = m, l.default = p
}), 98)