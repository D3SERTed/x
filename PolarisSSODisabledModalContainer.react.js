__d("PolarisSSODisabledModalContainer.react", ["fbt", "IGCoreDialog.react", "PolarisFBConnectActions", "PolarisReactRedux.react", "react", "react-compiler-runtime", "useCometRouterDispatcher"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e = o("react-compiler-runtime").c(15),
            t = o("PolarisReactRedux.react").useDispatch(),
            n = r("useCometRouterDispatcher")(),
            a;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s._( /*BTDS*/ "Can't log in with Facebook"), e[0] = a) : a = e[0];
        var i = a,
            l;
        e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = s._( /*BTDS*/ "Try logging in with your password. Once you log in, you can enable logging in with accounts in your Accounts Center."), e[1] = l) : l = e[1];
        var c = l,
            d;
        e[2] !== t ? (d = function() {
            t(o("PolarisFBConnectActions").setDismissSSODisabledModal())
        }, e[2] = t, e[3] = d) : d = e[3];
        var m;
        e[4] === Symbol.for("react.memo_cache_sentinel") ? (m = s._( /*BTDS*/ "OK"), e[4] = m) : m = e[4];
        var p;
        e[5] !== d ? (p = u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            color: "ig-primary-button",
            onClick: d,
            children: m
        }), e[5] = d, e[6] = p) : p = e[6];
        var _;
        e[7] !== n ? (_ = function() {
            n == null || n.go("/accounts/password/reset/", {})
        }, e[7] = n, e[8] = _) : _ = e[8];
        var f;
        e[9] === Symbol.for("react.memo_cache_sentinel") ? (f = s._( /*BTDS*/ "Forgot Password?"), e[9] = f) : f = e[9];
        var g;
        e[10] !== _ ? (g = u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            color: "ig-primary-button",
            onClick: _,
            children: f
        }), e[10] = _, e[11] = g) : g = e[11];
        var h;
        return e[12] !== p || e[13] !== g ? (h = u.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            body: c,
            title: i,
            children: [p, g]
        }), e[12] = p, e[13] = g, e[14] = h) : h = e[14], h
    }
    l.default = c
}), 226)