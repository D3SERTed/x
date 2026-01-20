__d("PolarisBaseShell.react", ["CometErrorBoundary.react", "CometPlaceholder.react", "InstagramUserAgent", "JSResource", "PolarisCookieModal.react", "PolarisHttp500UnexpectedErrorPage.react", "PolarisReactRedux.react", "cr:27484", "lazyLoadComponent", "polarisCookieModalReducer", "polarisPrivacyFlowReducer", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.Fragment,
        d = r("lazyLoadComponent")(r("JSResource")("PolarisPrivacyFlowLauncher.react").__setRef("PolarisBaseShell.react")),
        m = {
            root: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                $$css: !0
            }
        };

    function p(t) {
        var a = o("react-compiler-runtime").c(17),
            l = t.children,
            s = t.forceShowCookieModal,
            p = t.forceShowPrivacyFlow,
            f = t.onConsentClose,
            g = t.xstyle,
            h = s === void 0 ? !1 : s,
            y = p === void 0 ? !1 : p,
            C = o("PolarisReactRedux.react").useSelector(o("polarisPrivacyFlowReducer").isPrivacyFlowVisible) || y,
            b = o("PolarisReactRedux.react").useSelector(o("polarisCookieModalReducer").isUserConsentModalVisible) || h,
            v = n("cr:27484") != null && !r("InstagramUserAgent").is_igvr ? n("cr:27484") : c,
            S;
        a[0] !== g ? (S = (e || (e = r("stylex"))).props(m.root, g), a[0] = g, a[1] = S) : S = a[1];
        var R;
        a[2] !== l ? (R = u.jsx(v, {
            children: l
        }), a[2] = l, a[3] = R) : R = a[3];
        var L;
        a[4] !== f || a[5] !== C ? (L = C === !0 ? u.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: u.jsx(d, {
                onConsentClose: f
            })
        }) : null, a[4] = f, a[5] = C, a[6] = L) : L = a[6];
        var E;
        a[7] !== f || a[8] !== b ? (E = b === !0 ? u.jsx(r("PolarisCookieModal.react"), {
            onAccept: f
        }) : null, a[7] = f, a[8] = b, a[9] = E) : E = a[9];
        var k;
        a[10] !== R || a[11] !== L || a[12] !== E ? (k = u.jsxs(r("CometErrorBoundary.react"), {
            fallback: _,
            type: "fatal",
            children: [R, L, E]
        }), a[10] = R, a[11] = L, a[12] = E, a[13] = k) : k = a[13];
        var I;
        return a[14] !== S || a[15] !== k ? (I = u.jsx("section", babelHelpers.extends({}, S, {
            children: k
        })), a[14] = S, a[15] = k, a[16] = I) : I = a[16], I
    }

    function _() {
        return u.jsx(r("PolarisHttp500UnexpectedErrorPage.react"), {})
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = p
}), 98)