__d("PolarisGlobalUIComponents.react", ["CometErrorBoundary.react", "CometPlaceholder.react", "CometRouteURL", "IGWebPreCallProvider.react", "PolarisAppStoreLauncher.react", "PolarisCallGatingHelpers", "PolarisConfig", "PolarisIsLiveProducerEnabled", "PolarisIsLoggedIn", "PolarisLiveCreationModalLazy.react", "PolarisMobilePostLoginUpsell.react", "PolarisOneTapLogin", "PolarisQPConstants", "PolarisReactRedux.react", "PolarisSwitchAccountsModalLazy.react", "PolarisToastWrapper.react", "PolarisUA", "PolarisXESwitcherUtil", "cr:1609", "cr:3106", "cr:4779", "cr:4839", "cr:7274", "cr:8738", "cr:9681", "polarisNavigationSelectors", "qex", "react", "react-compiler-runtime", "usePolarisXESwitcherDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = o("react-compiler-runtime").c(36),
            a = e.hasMobileNavs,
            l = e.pageIdentifier,
            c = e.viewer,
            p = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getHideNavQueryParam),
            _ = o("PolarisReactRedux.react").useSelector(m),
            f = _.isAccountSwitcherOpen,
            g = _.isLiveCreationModalOpen,
            h;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = o("PolarisUA").isMobile() && o("PolarisOneTapLogin").isCAASpiDialogEligible(), t[0] = h) : h = t[0];
        var y = h,
            C;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (C = r("qex")._("4280"), t[1] = C) : C = t[1];
        var b = C,
            v = b !== null && b !== "",
            S = o("CometRouteURL").useRouteURL(),
            R = S !== "/activate",
            L;
        if (t[2] !== S) {
            var E = ["/b/", "/ad_tools/"];
            L = !E.some(function(e) {
                return S.startsWith(e)
            }) && r("qex")._("4106") === !1, t[2] = S, t[3] = L
        } else L = t[3];
        var k = L,
            I = u(y && v && R && k),
            T = I[0],
            D = I[1],
            x;
        t[4] !== g ? (x = !o("PolarisUA").isMobile() && g && o("PolarisIsLiveProducerEnabled").isLiveProducerEnabled() ? s.jsx(r("PolarisLiveCreationModalLazy.react"), {}) : null, t[4] = g, t[5] = x) : x = t[5];
        var $ = x,
            P = null;
        if (y) {
            if (n("cr:7274")) {
                var N;
                t[6] === Symbol.for("react.memo_cache_sentinel") ? (N = s.jsx(n("cr:7274"), {}), t[6] = N) : N = t[6], P = N
            } else if (n("cr:8738")) {
                var M;
                t[7] === Symbol.for("react.memo_cache_sentinel") ? (M = s.jsx(n("cr:8738"), {}), t[7] = M) : M = t[7], P = M
            }
        }
        var w;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (w = s.jsx("div", {
            children: s.jsx(r("PolarisSwitchAccountsModalLazy.react"), {})
        }), t[8] = w) : w = t[8];
        var A = w,
            F = r("usePolarisXESwitcherDialog")(),
            O;
        t[9] !== a || t[10] !== c ? (O = {
            0: "",
            1: "xx7atzb"
        } [!!(a && c) << 0], t[9] = a, t[10] = c, t[11] = O) : O = t[11];
        var B;
        t[12] !== O ? (B = s.jsx(r("PolarisToastWrapper.react"), {
            className: O
        }), t[12] = O, t[13] = B) : B = t[13];
        var W;
        t[14] === Symbol.for("react.memo_cache_sentinel") ? (W = n("cr:9681") != null && s.jsx(n("cr:9681"), {
            slot: o("PolarisQPConstants").SLOTS.app_start
        }), t[14] = W) : W = t[14];
        var q;
        t[15] !== T ? (q = T ? s.jsx(r("PolarisMobilePostLoginUpsell.react"), {
            handleContinueBrowserClick: function() {
                return D(!1)
            }
        }) : P, t[15] = T, t[16] = q) : q = t[16];
        var U;
        t[17] !== q ? (U = s.jsx(r("CometErrorBoundary.react"), {
            fallback: d,
            type: "warn",
            children: q
        }), t[17] = q, t[18] = U) : U = t[18];
        var V;
        t[19] !== f || t[20] !== F ? (V = f && o("PolarisIsLoggedIn").isLoggedIn() && (o("PolarisXESwitcherUtil").shouldEnableIGWebXMDSSwitcher() ? F() : A), t[19] = f, t[20] = F, t[21] = V) : V = t[21];
        var H;
        t[22] === Symbol.for("react.memo_cache_sentinel") ? (H = s.jsx(r("CometErrorBoundary.react"), {
            type: "warn",
            children: n("cr:4779") != null && o("PolarisCallGatingHelpers").isIncomingCallEnabled() ? s.jsx(r("IGWebPreCallProvider.react"), {
                children: s.jsx(n("cr:4779"), {})
            }) : null
        }), t[22] = H) : H = t[22];
        var G;
        t[23] === Symbol.for("react.memo_cache_sentinel") ? (G = n("cr:3106") && s.jsx(n("cr:3106"), {}), t[23] = G) : G = t[23];
        var z;
        t[24] !== p || t[25] !== l || t[26] !== c ? (z = !v && o("PolarisConfig").probablyHasApp() && !p && n("cr:1609") && s.jsx("div", {
            children: s.jsx(n("cr:1609"), {
                pageID: l,
                viewer: c
            })
        }), t[24] = p, t[25] = l, t[26] = c, t[27] = z) : z = t[27];
        var j, K;
        t[28] === Symbol.for("react.memo_cache_sentinel") ? (j = s.jsx(r("PolarisAppStoreLauncher.react"), {}), K = n("cr:4839") != null ? s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: s.jsx(n("cr:4839"), {})
        }) : null, t[28] = j, t[29] = K) : (j = t[28], K = t[29]);
        var Q;
        return t[30] !== $ || t[31] !== U || t[32] !== V || t[33] !== z || t[34] !== B ? (Q = s.jsxs(s.Fragment, {
            children: [B, W, U, V, H, $, G, z, j, K]
        }), t[30] = $, t[31] = U, t[32] = V, t[33] = z, t[34] = B, t[35] = Q) : Q = t[35], Q
    }

    function d() {
        return s.jsx("div", {})
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e) {
        return e.navigation
    }
    l.default = c
}), 98)