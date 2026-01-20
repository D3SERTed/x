__d("PolarisNavigationSimple.react", ["fbt", "CometErrorBoundary.react", "CometHideLayerOnEscape.react", "CometOnOutsideClick.react", "CometRelay", "CometVisualCompletionAttributes", "IGDSIgLogoOutlineIcon.react", "InstagramODS", "InteractionTracing", "PolarisActivityFeedV2Stories.entrypoint", "PolarisActivityStoryActions", "PolarisAlsoFromMetaContextMenuNavItem.react", "PolarisIGAnimated.react", "PolarisIsLoggedIn", "PolarisMoreContextMenuNavItem.react", "PolarisNavLabelDisplayTypeContext", "PolarisNavigationActionConstants", "PolarisNavigationConstants", "PolarisNavigationIcons.react", "PolarisNavigationItem.react", "PolarisNavigationLayoutContext", "PolarisNavigationSubpanelHeroInteraction.react", "PolarisReactRedux.react", "PolarisRoutes", "PolarisSideNavSubpanel.react", "WebStorage", "cr:1971", "emptyFunction", "getPolarisKeyCommandConfig", "qpl", "react", "react-compiler-runtime", "react-spring-wwwig", "useCometRelayEntrypointContextualEnvironmentProvider", "useGlobalKeyCommands", "useIsDailyLimitEnforcementScreenActive", "usePolarisOnHomeClick", "usePolarisViewer", "usePrevious", "useSimplifiedDesktopNUX"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = u,
        m = d.useCallback,
        p = d.useEffect,
        _ = d.useState,
        f = 50,
        g = 72,
        h = 460,
        y = 238,
        C = 100,
        b = 1500,
        v = 4e3,
        S = "polaris_nav_auto_expand_seen";

    function R() {
        var t = (e || (e = r("WebStorage"))).getSessionStorage(),
            n = t == null ? void 0 : t.getItem(S);
        return n != null
    }
    var L = f,
        E = h,
        k = {
            tap_point: "topnav-link"
        };

    function I(t) {
        var a = o("react-compiler-runtime").c(64),
            i = t.customBackgroundColor,
            l = o("PolarisReactRedux.react").useDispatch(),
            u = r("usePolarisViewer")();
        n("cr:1971")();
        var d = _(null),
            m = d[0],
            f = d[1],
            L = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            E = L.navigationPosition,
            I = E === "bottom",
            $ = _(null),
            P = $[0],
            N = $[1],
            M = r("usePrevious")(P),
            w;
        a[0] === Symbol.for("react.memo_cache_sentinel") ? (w = function() {
            N(null)
        }, a[0] = w) : w = a[0];
        var A = w,
            F = M != null && P == null,
            O = M == null && P != null,
            B = O || F,
            W = r("useIsDailyLimitEnforcementScreenActive")(),
            q;
        a[1] !== P ? (q = function(t) {
            P === t && A()
        }, a[1] = P, a[2] = q) : q = a[2];
        var U = q,
            V = r("usePolarisOnHomeClick")(),
            H;
        a[3] !== V ? (H = function(t) {
            A(), o("PolarisIsLoggedIn").isLoggedIn() && r("InstagramODS").incr("web.navigation.click.desktop.logo"), V()
        }, a[3] = V, a[4] = H) : H = a[4];
        var G = H,
            z;
        a[5] === Symbol.for("react.memo_cache_sentinel") ? (z = function() {
            N(x)
        }, a[5] = z) : z = a[5];
        var j = z,
            K = r("useCometRelayEntrypointContextualEnvironmentProvider")(),
            Q = o("CometRelay").useEntryPointLoader(K, r("PolarisActivityFeedV2Stories.entrypoint")),
            X = Q[0],
            Y = Q[1],
            J;
        a[6] !== X || a[7] !== l || a[8] !== Y ? (J = function() {
            N(function(e) {
                if (e === o("PolarisNavigationConstants").NavigationSubpanel.Activity) return null;
                X == null ? Y({
                    routeParams: {
                        followRequests: !1,
                        media_id: null
                    },
                    routeProps: {}
                }) : l(o("PolarisActivityStoryActions").loadActivityFeed());
                var t = r("InteractionTracing").startInteraction({
                    interactionClass: "responsive",
                    qplEvent: r("qpl")._(553658869, "347"),
                    traceType: "INTERACTION"
                });
                return f(t), o("PolarisNavigationConstants").NavigationSubpanel.Activity
            })
        }, a[6] = X, a[7] = l, a[8] = Y, a[9] = J) : J = a[9];
        var Z = J,
            ee;
        a[10] === Symbol.for("react.memo_cache_sentinel") ? (ee = o("getPolarisKeyCommandConfig").getPolarisKeyCommandConfig("global", "toggleSearchPanel", function() {
            j()
        }), a[10] = ee) : ee = a[10];
        var te;
        a[11] !== Z ? (te = o("getPolarisKeyCommandConfig").getPolarisKeyCommandConfig("global", "toggleNotificationPanel", function() {
            Z()
        }), a[11] = Z, a[12] = te) : te = a[12];
        var ne;
        a[13] !== te ? (ne = [ee, te], a[13] = te, a[14] = ne) : ne = a[14], r("useGlobalKeyCommands")(ne);
        var re = r("useSimplifiedDesktopNUX")(),
            oe = _(!1),
            ae = oe[0],
            ie = oe[1],
            le = _(!1),
            se = le[0],
            ue = le[1],
            ce = _(!1),
            de = ce[0],
            me = ce[1],
            pe;
        a[15] === Symbol.for("react.memo_cache_sentinel") ? (pe = function() {
            ue(!0)
        }, a[15] = pe) : pe = a[15];
        var _e = pe,
            fe;
        a[16] === Symbol.for("react.memo_cache_sentinel") ? (fe = function() {
            ue(!1)
        }, a[16] = fe) : fe = a[16];
        var ge = fe,
            he;
        a[17] !== de ? (he = function() {
            de || me(!0)
        }, a[17] = de, a[18] = he) : he = a[18];
        var ye = he,
            Ce, be;
        a[19] !== P || a[20] !== I || a[21] !== re ? (Ce = function() {
            if (I && P != null) {
                A();
                return
            }
            if (!I && re && !R()) {
                var t = window.setTimeout(function() {
                        ie(!0)
                    }, b),
                    n = window.setTimeout(function() {
                        ie(!1);
                        var t = (e || (e = r("WebStorage"))).getSessionStorage();
                        t == null || t.setItem(S, "true")
                    }, b + v);
                return (function() {
                    window.clearTimeout(t), window.clearTimeout(n)
                })
            }
        }, be = [I, P, re], a[19] = P, a[20] = I, a[21] = re, a[22] = Ce, a[23] = be) : (Ce = a[22], be = a[23]), p(Ce, be);
        var ve = _(!1),
            Se = ve[0],
            Re = ve[1],
            Le = _(!1),
            Ee = Le[0],
            ke = Le[1],
            Ie = _(!1),
            Te = Ie[0],
            De = Ie[1],
            xe;
        a[24] === Symbol.for("react.memo_cache_sentinel") ? (xe = function(t) {
            Re(t), t || ue(!1)
        }, a[24] = xe) : xe = a[24];
        var $e = xe,
            Pe;
        a[25] === Symbol.for("react.memo_cache_sentinel") ? (Pe = function() {
            De(D)
        }, a[25] = Pe) : Pe = a[25];
        var Ne = Pe,
            Me = Se || Ee || Te,
            we;
        a[26] === Symbol.for("react.memo_cache_sentinel") ? (we = function() {
            N(null)
        }, a[26] = we) : we = a[26];
        var Ae = we,
            Fe = P === o("PolarisNavigationConstants").NavigationSubpanel.Activity,
            Oe = P === o("PolarisNavigationConstants").NavigationSubpanel.Search,
            Be = P !== null || !I && !ae && !(se && de) && !Me,
            We;
        a[27] === Symbol.for("react.memo_cache_sentinel") ? (We = {
            duration: C,
            easing: T
        }, a[27] = We) : We = a[27];
        var qe = We,
            Ue = o("react-spring-wwwig").useSpringRef(),
            Ve = P != null ? h : Be ? g : y,
            He;
        a[28] !== Ue || a[29] !== Ve ? (He = {
            config: qe,
            ref: Ue,
            width: Ve
        }, a[28] = Ue, a[29] = Ve, a[30] = He) : He = a[30];
        var Ge = o("react-spring-wwwig").useSpring(He),
            ze;
        a[31] !== Ue ? (ze = [Ue], a[31] = Ue, a[32] = ze) : ze = a[32];
        var je;
        a[33] === Symbol.for("react.memo_cache_sentinel") ? (je = [0, 0, 0, 0], a[33] = je) : je = a[33], o("react-spring-wwwig").useChain(ze, je);
        var Ke;
        a[34] !== P || a[35] !== I || a[36] !== Z || a[37] !== Fe || a[38] !== Te || a[39] !== W || a[40] !== Oe || a[41] !== u ? (Ke = I && c.jsx("div", {
            className: "xvbhtw8 x1yvgwvq x13fuv20 x178xt8z x9f619 x78zum5 x1q0g3np x10wjd1d xaw8158 x1n2onr6 xh8yej3",
            children: !W && c.jsx(r("PolarisNavigationIcons.react"), {
                activeSubpanel: P,
                bottomNavigation: I,
                handleActivityJewelClick: Z,
                handleCreationJewelClick: Ne,
                handleSearchPanelClick: j,
                iconSize: 24,
                isActivityModalOpen: Fe,
                isCreationMenuOpen: Te,
                isSearchSubpanelOpen: Oe,
                productAttribution: k,
                setActiveSubpanel: N,
                viewer: u
            })
        }), a[34] = P, a[35] = I, a[36] = Z, a[37] = Fe, a[38] = Te, a[39] = W, a[40] = Oe, a[41] = u, a[42] = Ke) : Ke = a[42];
        var Qe;
        a[43] !== P || a[44] !== X || a[45] !== I || a[46] !== U || a[47] !== i || a[48] !== Be || a[49] !== Z || a[50] !== G || a[51] !== ye || a[52] !== Fe || a[53] !== Te || a[54] !== W || a[55] !== Oe || a[56] !== B || a[57] !== Ge || a[58] !== m || a[59] !== u ? (Qe = !I && c.jsx("div", {
            onMouseEnter: _e,
            onMouseLeave: ge,
            onMouseMove: ye,
            children: c.jsx(r("PolarisNavLabelDisplayTypeContext").Provider, {
                value: Be ? "hidden" : "visible",
                children: c.jsx(r("CometHideLayerOnEscape.react"), {
                    onHide: function() {
                        return A()
                    },
                    children: c.jsx(r("CometOnOutsideClick.react"), {
                        onOutsideClick: function() {
                            return A()
                        },
                        children: function(t) {
                            return c.jsx("div", {
                                className: "x78zum5 x1q0g3np x1gvbg2u x1o0tod x1qughib x10l6tqk x13vifvy x1vjfegm xleuxlb xxfw5ft x1mh60rb x1f91t4q",
                                "data-testid": void 0,
                                ref: t,
                                children: c.jsxs(r("PolarisIGAnimated.react").div, {
                                    className: {
                                        0: "xvbhtw8 x1cy8zhl x9f619 x78zum5 xdt5ytf x1gvbg2u x1qughib",
                                        1: "xvbhtw8 x6ikm8r x1cy8zhl x9f619 x78zum5 xdt5ytf x1gvbg2u x1qughib"
                                    } [!!B << 0],
                                    style: babelHelpers.extends({}, Ge, i !== void 0 && {
                                        backgroundColor: i
                                    }),
                                    children: [P == null && c.jsxs("div", {
                                        className: "x1cy8zhl x9f619 x78zum5 xdt5ytf x1gvbg2u x1qughib x1y1aw1k xpdmqnj xx6bls6 x1g0dm76 xh8yej3",
                                        children: [c.jsx("div", babelHelpers.extends({
                                            className: "x1n2onr6 xh8yej3"
                                        }, r("CometVisualCompletionAttributes").IGNORE_DYNAMIC, {
                                            children: c.jsx("div", {
                                                className: "x1lliihq xsdox4t x1useyqa",
                                                children: c.jsx(r("PolarisNavigationItem.react"), {
                                                    "data-testid": void 0,
                                                    href: o("PolarisRoutes").FEED_PATH,
                                                    icon: c.jsx(r("IGDSIgLogoOutlineIcon.react"), {
                                                        alt: s._( /*BTDS*/ "Instagram"),
                                                        size: 24
                                                    }),
                                                    label: "",
                                                    onClick: G,
                                                    productAttribution: k,
                                                    section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_HOME
                                                })
                                            })
                                        })), c.jsx("div", {
                                            className: "x6s0dn4 x78zum5 xdt5ytf x1iyjqo2 xh8yej3",
                                            children: !W && c.jsx(r("PolarisNavigationIcons.react"), {
                                                activeSubpanel: P,
                                                bottomNavigation: I,
                                                handleActivityJewelClick: Z,
                                                handleCreationJewelClick: Ne,
                                                handleSearchPanelClick: j,
                                                iconSize: 24,
                                                isActivityModalOpen: Fe,
                                                isCreationMenuOpen: Te,
                                                isSearchSubpanelOpen: Oe,
                                                productAttribution: k,
                                                setActiveSubpanel: N,
                                                viewer: u
                                            })
                                        }), c.jsxs("div", {
                                            className: "xl5mz7h xhuyl8g",
                                            children: [c.jsx(r("PolarisMoreContextMenuNavItem.react"), {
                                                onMenuStateChange: $e,
                                                productAttribution: k,
                                                size: 24
                                            }), c.jsx(r("PolarisAlsoFromMetaContextMenuNavItem.react"), {
                                                iconSize: 24,
                                                isCollapsed: Be,
                                                onMenuStateChange: ke,
                                                productAttribution: k
                                            })]
                                        })]
                                    }), P != null && c.jsx(r("CometErrorBoundary.react"), {
                                        fallback: r("emptyFunction").thatReturnsNull,
                                        onError: Ae,
                                        type: "warn",
                                        children: c.jsx("div", {
                                            className: "xvbhtw8 x1vjgj0v x78zum5 xdt5ytf x5yr21d x6ikm8r x1odjw0f x1oy3ieq",
                                            children: c.jsx("div", babelHelpers.extends({}, r("CometVisualCompletionAttributes").IGNORE_DYNAMIC, {
                                                children: c.jsx(r("PolarisNavigationSubpanelHeroInteraction.react"), {
                                                    activeSubpanel: P,
                                                    interactionID: m,
                                                    children: c.jsx(r("PolarisSideNavSubpanel.react"), {
                                                        activeSubpanel: P,
                                                        activityFeedEntrypointRef: X,
                                                        closeSubpanel: U,
                                                        transitionStyles: {
                                                            opacity: 1
                                                        }
                                                    })
                                                })
                                            }))
                                        })
                                    })]
                                })
                            })
                        }
                    })
                })
            })
        }), a[43] = P, a[44] = X, a[45] = I, a[46] = U, a[47] = i, a[48] = Be, a[49] = Z, a[50] = G, a[51] = ye, a[52] = Fe, a[53] = Te, a[54] = W, a[55] = Oe, a[56] = B, a[57] = Ge, a[58] = m, a[59] = u, a[60] = Qe) : Qe = a[60];
        var Xe;
        return a[61] !== Ke || a[62] !== Qe ? (Xe = c.jsxs(c.Fragment, {
            children: [Ke, Qe]
        }), a[61] = Ke, a[62] = Qe, a[63] = Xe) : Xe = a[63], Xe
    }

    function T(e) {
        return e * e * e
    }

    function D(e) {
        return !e
    }

    function x(e) {
        return e === o("PolarisNavigationConstants").NavigationSubpanel.Search ? null : o("PolarisNavigationConstants").NavigationSubpanel.Search
    }
    l.default = I
}), 226)