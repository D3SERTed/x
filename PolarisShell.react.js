__d("PolarisShell.react", ["CometErrorBoundary.react", "CometHeroInteractionContextPassthrough.react", "CometPlaceholder.react", "InstagramSEOCrawlBot", "PolarisBaseShell.react", "PolarisConfig", "PolarisHttp500UnexpectedErrorPage.react", "PolarisLoggedInAppBannerLayoutWrapper.react", "PolarisLoggedOutUtils", "PolarisNavigationLayoutContext", "PolarisPageLayoutHandler.react", "PolarisReactRedux.react", "PolarisShellFooter.react", "PolarisShellHeader.react", "PolarisUA", "cr:4347", "cr:9512", "deferredLoadComponent", "react", "react-compiler-runtime", "requireDeferred", "stylex", "useHasLoggedOutMobileTopNav", "usePolarisFeedVariantScrollRestore", "usePolarisFingerprintingDisclosureSeen", "usePolarisMinimalContent", "usePolarisOSPLogging", "usePolarisViewer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useLayoutEffect,
        d = r("deferredLoadComponent")(r("requireDeferred")("PolarisGlobalUIComponents.react").__setRef("PolarisShell.react")),
        m = {
            customBackgroundColor: function(t) {
                return [{
                    backgroundColor: t != null ? "xl8spv7" : t,
                    $$css: !0
                }, {
                    "--x-backgroundColor": t != null ? t : void 0
                }]
            },
            desktopRoot: {
                minHeight: "xg6iff7",
                $$css: !0
            },
            main: {
                justifyContent: "xl56j7k",
                $$css: !0
            },
            mainCommon: {
                backgroundColor: "xvbhtw8",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                flexGrow: "x1iyjqo2",
                $$css: !0
            },
            mainPositionRelative: {
                position: "x1n2onr6",
                $$css: !0
            },
            mobileMain: {
                justifyContent: "x1nhvcw1",
                $$css: !0
            },
            mobileMainWithLoggedOutHeader: {
                paddingTop: "x1p5oq8j",
                $$css: !0
            },
            mobileRoot: {
                minHeight: "x1wjobn4",
                $$css: !0
            },
            mobileRootWithFooterBelowViewport: {
                minHeight: "x1ov3xa9",
                $$css: !0
            }
        };

    function p(e, t, n, a) {
        var i = o("react-compiler-runtime").c(11),
            l = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            s = l.navigationPosition,
            u = o("PolarisLoggedOutUtils").usePolarisNewLoggedOutCTA(e),
            c = o("usePolarisMinimalContent").usePolarisMinimalContent(),
            d = !a && s === "bottom",
            m = r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot,
            p;
        i[0] === Symbol.for("react.memo_cache_sentinel") ? (p = o("PolarisConfig").shouldAlignCrawlerUIWithUserUIForProfile(), i[0] = p) : p = i[0];
        var _ = p;
        if (t || c) {
            var f;
            return i[1] !== d ? (f = {
                hasMobileNavs: d,
                shouldShowFooter: m && !_
            }, i[1] = d, i[2] = f) : f = i[2], f
        }
        var g;
        i[3] !== n || i[4] !== d || i[5] !== u || i[6] !== a ? (g = m && !_ || n || a || !d || o("PolarisUA").isMobile() && u, i[3] = n, i[4] = d, i[5] = u, i[6] = a, i[7] = g) : g = i[7];
        var h;
        return i[8] !== d || i[9] !== g ? (h = {
            hasMobileNavs: d,
            shouldShowFooter: g
        }, i[8] = d, i[9] = g, i[10] = h) : h = i[10], h
    }

    function _(t) {
        var a = o("react-compiler-runtime").c(43),
            i = t.children,
            l = t.customBackgroundColor,
            s = t.footerVariant,
            _ = t.forceShowFooter,
            h = t.hideFooter,
            y = t.hideHeader,
            C = t.hideNavigation,
            b = t.includeLanguageAndCopyrightInFooter,
            v = t.mobileHeader,
            S = t.pageIdentifier,
            R = t.pushFooterOutsideViewport,
            L = t.seoCrawlingPoolQuery,
            E = t.xstyle,
            k = s === void 0 ? "centered" : s,
            I = _ === void 0 ? !1 : _,
            T = h === void 0 ? !1 : h,
            D = y === void 0 ? !1 : y,
            x = C === void 0 ? !1 : C,
            $ = R === void 0 ? !1 : R,
            P = o("PolarisReactRedux.react").useDispatch(),
            N = o("PolarisReactRedux.react").useSelector(g),
            M = r("usePolarisFingerprintingDisclosureSeen")(),
            w = M[0],
            A = M[1],
            F = r("useHasLoggedOutMobileTopNav")(),
            O;
        a[0] !== P || a[1] !== w || a[2] !== N || a[3] !== A ? (O = function() {
            var e = function() {
                n("cr:4347") == null || N || w || (A(), P({
                    type: "IP_FINGERPRINTING_DISMISSED"
                }))
            };
            if (n("cr:4347") != null && !N && !w) {
                var t;
                return (t = window) == null || t.addEventListener("scroll", e), (function() {
                    var t;
                    (t = window) == null || t.removeEventListener("scroll", e)
                })
            }
        }, a[0] = P, a[1] = w, a[2] = N, a[3] = A, a[4] = O) : O = a[4];
        var B;
        a[5] !== P || a[6] !== w || a[7] !== N || a[8] !== S || a[9] !== A ? (B = [P, w, N, S, A], a[5] = P, a[6] = w, a[7] = N, a[8] = S, a[9] = A, a[10] = B) : B = a[10], c(O, B);
        var W = r("usePolarisViewer")(),
            q = p(S, T, I, x),
            U = q.hasMobileNavs,
            V = q.shouldShowFooter;
        r("usePolarisFeedVariantScrollRestore")(), r("usePolarisOSPLogging")();
        var H;
        a[11] !== D || a[12] !== v ? (H = !D && u.jsx(r("PolarisShellHeader.react"), {
            mobileHeader: v
        }), a[11] = D, a[12] = v, a[13] = H) : H = a[13];
        var G;
        a[14] !== l || a[15] !== F || a[16] !== $ || a[17] !== E ? (G = (e || (e = r("stylex"))).props(m.mainCommon, o("PolarisUA").isMobile() ? m.mobileMain : m.main, o("PolarisUA").isMobile() && m.mainPositionRelative, F && m.mobileMainWithLoggedOutHeader, $ && m.mobileRootWithFooterBelowViewport, l !== void 0 && m.customBackgroundColor(l), E), a[14] = l, a[15] = F, a[16] = $, a[17] = E, a[18] = G) : G = a[18];
        var z;
        a[19] !== i ? (z = i != null && u.jsx(r("CometErrorBoundary.react"), {
            fallback: f,
            type: "fatal",
            children: i
        }), a[19] = i, a[20] = z) : z = a[20];
        var j;
        a[21] !== G || a[22] !== z ? (j = u.jsx(r("PolarisLoggedInAppBannerLayoutWrapper.react"), {
            children: u.jsx("main", babelHelpers.extends({}, G, {
                role: "main",
                children: z
            }))
        }), a[21] = G, a[22] = z, a[23] = j) : j = a[23];
        var K;
        a[24] !== l || a[25] !== k || a[26] !== b || a[27] !== L || a[28] !== V ? (K = V ? u.jsx(r("PolarisShellFooter.react"), {
            customBackgroundColor: l,
            footerVariant: k,
            includeLanguageAndCopyrightInFooter: b,
            seoCrawlingPoolQuery: L
        }) : null, a[24] = l, a[25] = k, a[26] = b, a[27] = L, a[28] = V, a[29] = K) : K = a[29];
        var Q;
        a[30] !== x ? (Q = x && n("cr:4347") != null && u.jsx(n("cr:4347"), {
            shouldHideBottomNavBar: x
        }), a[30] = x, a[31] = Q) : Q = a[31];
        var X;
        a[32] !== U || a[33] !== S || a[34] !== W ? (X = u.jsx(r("CometHeroInteractionContextPassthrough.react"), {
            clear: !0,
            children: u.jsx(r("CometPlaceholder.react"), {
                fallback: null,
                name: "PolarisGlobalUIComponents",
                children: u.jsx(d, {
                    hasMobileNavs: U,
                    pageIdentifier: S,
                    viewer: W
                })
            })
        }), a[32] = U, a[33] = S, a[34] = W, a[35] = X) : X = a[35];
        var Y;
        a[36] === Symbol.for("react.memo_cache_sentinel") ? (Y = n("cr:9512") != null && u.jsx(n("cr:9512"), {}), a[36] = Y) : Y = a[36];
        var J;
        return a[37] !== j || a[38] !== K || a[39] !== Q || a[40] !== X || a[41] !== H ? (J = u.jsxs(r("PolarisBaseShell.react"), {
            xstyle: o("PolarisUA").isMobile() ? m.mobileRoot : m.desktopRoot,
            children: [H, j, K, Q, X, Y]
        }), a[37] = j, a[38] = K, a[39] = Q, a[40] = X, a[41] = H, a[42] = J) : J = a[42], J
    }

    function f() {
        return u.jsx(r("PolarisHttp500UnexpectedErrorPage.react"), {})
    }
    f.displayName = f.name + " [from " + i.id + "]";

    function g(e) {
        return e.consent.ipFingerprintingDismissed
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(8),
            n;
        t[0] !== e ? (n = u.jsx(_, babelHelpers.extends({}, e)), t[0] = e, t[1] = n) : n = t[1];
        var a;
        t[2] !== e.customBackgroundColor || t[3] !== n ? (a = u.jsx(r("PolarisPageLayoutHandler.react"), {
            customBackgroundColor: e.customBackgroundColor,
            children: n
        }), t[2] = e.customBackgroundColor, t[3] = n, t[4] = a) : a = t[4];
        var i;
        return t[5] !== e.hideNavigation || t[6] !== a ? (i = u.jsx(o("PolarisNavigationLayoutContext").PolarisNavigationLayoutContextProvider, {
            hideNavigation: e.hideNavigation,
            children: a
        }), t[5] = e.hideNavigation, t[6] = a, t[7] = i) : i = t[7], i
    }
    l.default = h
}), 98)