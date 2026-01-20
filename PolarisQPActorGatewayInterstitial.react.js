__d("PolarisQPActorGatewayInterstitial.react", ["PolarisActorGatewayDialog.entrypoint", "PolarisQPActions", "PolarisReactRedux.react", "react", "react-compiler-runtime", "useIGDSEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e) {
        var t = o("react-compiler-runtime").c(9),
            n = o("PolarisReactRedux.react").useDispatch(),
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
            routeParams: {},
            routeProps: {}
        }, t[0] = a) : a = t[0];
        var i = r("useIGDSEntryPointDialog")(r("PolarisActorGatewayDialog.entrypoint"), a),
            l = i[0],
            s = c(!1),
            d;
        t[1] !== e.slot ? (d = function(n) {
            return n.qp[e.slot].qpDismissed
        }, t[1] = e.slot, t[2] = d) : d = t[2];
        var m = o("PolarisReactRedux.react").useSelector(d),
            p, _;
        return t[3] !== n || t[4] !== m || t[5] !== e.slot || t[6] !== l ? (p = function() {
            s.current === !1 && !m && (s.current = !0, l({}, function() {
                n(o("PolarisQPActions").dismissQP(e.slot))
            }))
        }, _ = [l, n, e.slot, m], t[3] = n, t[4] = m, t[5] = e.slot, t[6] = l, t[7] = p, t[8] = _) : (p = t[7], _ = t[8]), u(p, _), null
    }
    l.default = d
}), 98)