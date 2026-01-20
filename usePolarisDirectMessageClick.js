__d("usePolarisDirectMessageClick", ["IGDChatTabsStateContext.react", "PolarisConfig", "PolarisDirectActionMessageFromProfile", "PolarisIsLoggedIn", "PolarisLoggedOutCtaClickLogger", "PolarisReactRedux.react", "PolarisUA", "Promise", "react", "react-compiler-runtime", "usePolarisLoggedOutBlockingEntryPointDialog", "usePolarisLoggedOutIntentAction", "usePolarisLoggedOutIntentEntryPointDialog", "usePolarisLoggedOutShowIncreasedFeatureWalls", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useCallback,
        d = u.useState;

    function m(t, a, i) {
        var l = o("react-compiler-runtime").c(22),
            s = r("usePolarisPageID")(),
            u = o("PolarisReactRedux.react").useDispatch(),
            c = d(!1),
            m = c[0],
            p = c[1],
            _ = r("usePolarisLoggedOutIntentAction")(),
            f = r("usePolarisLoggedOutBlockingEntryPointDialog")(),
            g = f[0],
            h = f[1],
            y = r("usePolarisLoggedOutIntentEntryPointDialog")(),
            C = y[0],
            b = y[1],
            v = r("usePolarisLoggedOutShowIncreasedFeatureWalls")(),
            S = o("IGDChatTabsStateContext.react").useIGDChatTabsDispatch(),
            R;
        l[0] !== i ? (R = i != null && o("PolarisUA").isDesktop(), l[0] = i, l[1] = R) : R = l[1];
        var L = R,
            E;
        l[2] !== S || l[3] !== s || l[4] !== u || l[5] !== i || l[6] !== g || l[7] !== _ || l[8] !== C || l[9] !== L || l[10] !== v || l[11] !== t || l[12] !== a ? (E = function() {
            return new(e || (e = n("Promise")))(function(r) {
                if (p(!0), o("PolarisIsLoggedIn").isLoggedIn()) {
                    var l = o("PolarisDirectActionMessageFromProfile").messageFromProfile(t, S, L, i),
                        c = u(l);
                    (e || (e = n("Promise"))).resolve(c).finally(function() {
                        p(!1), r()
                    })
                } else o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("message", "contextual_cta", s), o("PolarisUA").isDesktop() && (o("PolarisConfig").isLoggedOutFRXEligible() || v()) ? C == null || C({
                    source: "direct"
                }) : o("PolarisUA").isDesktop() && !o("PolarisConfig").isLoggedOutFRXEligible() ? g == null || g({
                    source: "direct"
                }) : _({
                    source: "direct",
                    username: a
                }), p(!1), r()
            })
        }, l[2] = S, l[3] = s, l[4] = u, l[5] = i, l[6] = g, l[7] = _, l[8] = C, l[9] = L, l[10] = v, l[11] = t, l[12] = a, l[13] = E) : E = l[13];
        var k = E,
            I;
        l[14] !== h || l[15] !== b || l[16] !== v ? (I = function() {
            o("PolarisUA").isDesktop() && (o("PolarisConfig").isLoggedOutFRXEligible() || v()) ? b == null || b(!0) : o("PolarisUA").isDesktop() && !o("PolarisConfig").isLoggedOutFRXEligible() && (h == null || h(!0))
        }, l[14] = h, l[15] = b, l[16] = v, l[17] = I) : I = l[17];
        var T = I,
            D;
        return l[18] !== k || l[19] !== T || l[20] !== m ? (D = [k, T, m], l[18] = k, l[19] = T, l[20] = m, l[21] = D) : D = l[21], D
    }
    l.default = m
}), 98)