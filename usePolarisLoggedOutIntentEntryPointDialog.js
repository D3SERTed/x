__d("usePolarisLoggedOutIntentEntryPointDialog", ["PolarisIsLoggedIn", "react-compiler-runtime", "usePolarisLoggedOutAppSheetEntryPointDialog", "usePolarisLoggedOutAppUpsellEntryPointDialog", "usePolarisLoggedOutAuthFormEntryPointDialog", "usePolarisLoggedOutContentWallEntryPointDialog", "usePolarisLoggedOutDynamicEntryPointDialog", "usePolarisLoggedOutOptimizedEntrypointDialogs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "button_aggressive";

    function s(t) {
        var n = o("react-compiler-runtime").c(21),
            a;
        n[0] !== t ? (a = t === void 0 ? {} : t, n[0] = t, n[1] = a) : a = n[1];
        var i = a,
            l = r("usePolarisLoggedOutContentWallEntryPointDialog")(i, e),
            s = l[0],
            u = l[1],
            c = o("usePolarisLoggedOutDynamicEntryPointDialog").usePolarisLoggedOutDynamicIntentEntryPointDialog(i, e),
            d = c[0],
            m = c[1],
            p = r("usePolarisLoggedOutAppSheetEntryPointDialog")(e),
            _ = p[0],
            f = p[1],
            g = i == null ? void 0 : i.triggeringUserId,
            h;
        n[2] !== g ? (h = {
            triggeringUserId: g
        }, n[2] = g, n[3] = h) : h = n[3];
        var y = r("usePolarisLoggedOutAppUpsellEntryPointDialog")(h, e),
            C = y[0],
            b = y[1],
            v = o("usePolarisLoggedOutAuthFormEntryPointDialog").usePolarisLoggedOutAuthFormEntryPointDialog(e),
            S = v[0],
            R = v[1],
            L = r("usePolarisLoggedOutOptimizedEntrypointDialogs")();
        if (o("PolarisIsLoggedIn").isLoggedIn()) {
            var E;
            return n[4] === Symbol.for("react.memo_cache_sentinel") ? (E = [null, null], n[4] = E) : E = n[4], E
        }
        var k;
        n[5] !== _ || n[6] !== C || n[7] !== S || n[8] !== s || n[9] !== d ? (k = function(t, n) {
            if (s) return s(babelHelpers.extends({}, t, {
                variant: "feature_wall"
            }), n);
            if (d) {
                var e = t.source;
                return d({
                    source: e
                }, n)
            }
            if (_) {
                var r = t.source;
                return _({
                    source: r
                }, n)
            }
            if (C) {
                var o = t.source;
                return C({
                    isDismissible: !0,
                    source: o
                }, n)
            }
            var a = t.contentReportingLink,
                i = t.nextUrl,
                l = t.source;
            return S({
                contentReportingLink: a,
                isDismissible: !0,
                nextUrl: i,
                source: l
            }, n)
        }, n[5] = _, n[6] = C, n[7] = S, n[8] = s, n[9] = d, n[10] = k) : k = n[10];
        var I = k,
            T;
        n[11] !== f || n[12] !== b || n[13] !== R || n[14] !== u || n[15] !== m || n[16] !== L ? (T = function(t) {
            var e = t === void 0 ? !0 : t;
            if (L()) return u ? u(e) : m ? m(e) : f ? f(e) : b ? b(e) : R(e)
        }, n[11] = f, n[12] = b, n[13] = R, n[14] = u, n[15] = m, n[16] = L, n[17] = T) : T = n[17];
        var D = T,
            x;
        return n[18] !== D || n[19] !== I ? (x = [I, D], n[18] = D, n[19] = I, n[20] = x) : x = n[20], x
    }
    l.default = s
}), 98)