__d("PolarisNavigation.react", ["fbt", "CometErrorBoundary.react", "CometHideLayerOnEscape.react", "CometOnOutsideClick.react", "CometRelay", "CometVisualCompletionAttributes", "IGDSIgLogoOutlineIcon.react", "InstagramODS", "InteractionTracing", "PolarisActivityFeedV2Stories.entrypoint", "PolarisActivityStoryActions", "PolarisAlsoFromMetaContextMenuNavItem.react", "PolarisDesktopLogo.react", "PolarisIGAnimated.react", "PolarisIsLoggedIn", "PolarisLoggedInNavigationExposure", "PolarisMoreContextMenuNavItem.react", "PolarisNavLabelDisplayTypeContext", "PolarisNavigationActionConstants", "PolarisNavigationActions", "PolarisNavigationConstants", "PolarisNavigationHelpers", "PolarisNavigationIcons.react", "PolarisNavigationItem.react", "PolarisNavigationLayoutContext", "PolarisNavigationSubpanelHeroInteraction.react", "PolarisReactRedux.react", "PolarisRoutes", "PolarisSideNavSubpanel.react", "PolarisThreadsNavItemWithBadge.react", "adjustXValueForTextDirection", "cr:1971", "cr:19790", "cr:4632", "emptyFunction", "getPolarisKeyCommandConfig", "qex", "qpl", "react", "react-compiler-runtime", "react-spring-wwwig", "stylex", "useCometRelayEntrypointContextualEnvironmentProvider", "useGlobalKeyCommands", "useIsDailyLimitEnforcementScreenActive", "useMatchViewport", "usePolarisOnHomeClick", "usePolarisViewer", "usePrevious"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = u,
        m = d.useCallback,
        p = d.useState,
        _ = {
            mobileNavItemWrapper: {
                backgroundColor: "xvbhtw8",
                width: "xh8yej3",
                $$css: !0
            },
            navItemWrapper: {
                borderInlineEndColor: "x6usi7g",
                borderInlineEndStyle: "x18b5jzi",
                borderInlineEndWidth: "x1lun4ml",
                zIndex: "x1vjfegm",
                $$css: !0
            },
            navItemWrapperIsAnimating: {
                overflowX: "x6ikm8r",
                $$css: !0
            }
        },
        f = {
            tap_point: "topnav-link"
        };

    function g(t) {
        var a = o("react-compiler-runtime").c(90),
            i = t.customBackgroundColor,
            l = o("PolarisReactRedux.react").useDispatch(),
            u = r("usePolarisViewer")(),
            d = r("PolarisLoggedInNavigationExposure").desktop.has_other_apps_overflow;
        n("cr:1971")();
        var m = p(null),
            g = m[0],
            C = m[1],
            b = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            v = b.collapseNav,
            S = b.navigationPosition,
            R = b.showLabels,
            L = S === "bottom",
            E = p(null),
            k = E[0],
            I = E[1],
            T = r("usePrevious")(k),
            D;
        a[0] === Symbol.for("react.memo_cache_sentinel") ? (D = function() {
            I(null)
        }, a[0] = D) : D = a[0];
        var x = D,
            $ = p(L),
            P = $[0],
            N = $[1];
        L !== P && (N(L), L && k != null && I(null));
        var M = T != null && k == null,
            w = T == null && k != null,
            A = w || M,
            F = r("useIsDailyLimitEnforcementScreenActive")(),
            O;
        a[1] !== k ? (O = function(t) {
            k === t && x()
        }, a[1] = k, a[2] = O) : O = a[2];
        var B = O,
            W = r("usePolarisOnHomeClick")(),
            q;
        a[3] !== W ? (q = function(t) {
            x(), o("PolarisIsLoggedIn").isLoggedIn() && r("InstagramODS").incr("web.navigation.click.desktop.logo"), W()
        }, a[3] = W, a[4] = q) : q = a[4];
        var U = q,
            V;
        a[5] === Symbol.for("react.memo_cache_sentinel") ? (V = function() {
            I(y)
        }, a[5] = V) : V = a[5];
        var H = V,
            G = r("useCometRelayEntrypointContextualEnvironmentProvider")(),
            z = o("CometRelay").useEntryPointLoader(G, r("PolarisActivityFeedV2Stories.entrypoint")),
            j = z[0],
            K = z[1],
            Q;
        a[6] !== j || a[7] !== l || a[8] !== K ? (Q = function() {
            I(function(e) {
                if (e === o("PolarisNavigationConstants").NavigationSubpanel.Activity) return null;
                var t = r("qex")._("346");
                t === !0 && j == null ? K({
                    routeParams: {
                        followRequests: !1,
                        media_id: null
                    },
                    routeProps: {}
                }) : l(o("PolarisActivityStoryActions").loadActivityFeed());
                var n = r("InteractionTracing").startInteraction({
                    interactionClass: "responsive",
                    qplEvent: r("qpl")._(553658869, "347"),
                    traceType: "INTERACTION"
                });
                return C(n), o("PolarisNavigationConstants").NavigationSubpanel.Activity
            })
        }, a[6] = j, a[7] = l, a[8] = K, a[9] = Q) : Q = a[9];
        var X = Q,
            Y;
        a[10] === Symbol.for("react.memo_cache_sentinel") ? (Y = o("getPolarisKeyCommandConfig").getPolarisKeyCommandConfig("global", "toggleSearchPanel", function() {
            H()
        }), a[10] = Y) : Y = a[10];
        var J;
        a[11] !== X ? (J = o("getPolarisKeyCommandConfig").getPolarisKeyCommandConfig("global", "toggleNotificationPanel", function() {
            X()
        }), a[11] = X, a[12] = J) : J = a[12];
        var Z;
        a[13] !== J ? (Z = [Y, J], a[13] = J, a[14] = Z) : Z = a[14], r("useGlobalKeyCommands")(Z);
        var ee = p(!1),
            te = ee[0],
            ne = ee[1],
            re;
        a[15] === Symbol.for("react.memo_cache_sentinel") ? (re = function() {
            ne(h)
        }, a[15] = re) : re = a[15];
        var oe = re,
            ae;
        a[16] === Symbol.for("react.memo_cache_sentinel") ? (ae = function() {
            I(null)
        }, a[16] = ae) : ae = a[16];
        var ie = ae,
            le = k === o("PolarisNavigationConstants").NavigationSubpanel.Activity,
            se = k === o("PolarisNavigationConstants").NavigationSubpanel.Search,
            ue = k !== null || v === !0 && !L,
            ce = r("useMatchViewport")("min", "width", 1920),
            de = r("useMatchViewport")("min", "width", 1264) && !ce,
            me = v ? o("PolarisNavigationHelpers").NARROW_NAV_WIDTH - o("PolarisNavigationHelpers").NARROW_NAV_WIDTH : ce ? o("PolarisNavigationHelpers").WIDE_NAV_WIDTH - o("PolarisNavigationHelpers").NARROW_NAV_WIDTH : de ? o("PolarisNavigationHelpers").MEDIUM_NAV_WIDTH - o("PolarisNavigationHelpers").NARROW_NAV_WIDTH : o("PolarisNavigationHelpers").NARROW_NAV_WIDTH - o("PolarisNavigationHelpers").NARROW_NAV_WIDTH,
            pe;
        a[17] === Symbol.for("react.memo_cache_sentinel") ? (pe = {
            duration: o("PolarisNavigationHelpers").SLIDE_ANIMATION_DURATION,
            easing: o("PolarisNavigationHelpers").easeInOutFn
        }, a[17] = pe) : pe = a[17];
        var _e = pe,
            fe;
        a[18] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
            duration: o("PolarisNavigationHelpers").FADE_ANIMATION_DURATION,
            easing: o("PolarisNavigationHelpers").easeInOutFn
        }, a[18] = fe) : fe = a[18];
        var ge = fe,
            he = o("react-spring-wwwig").useSpringRef(),
            ye;
        a[19] !== ue || a[20] !== me ? (ye = ue ? "translateX(" + r("adjustXValueForTextDirection")(-1 * me) + "px)" : "translateX(" + r("adjustXValueForTextDirection")(0) + "px)", a[19] = ue, a[20] = me, a[21] = ye) : ye = a[21];
        var Ce;
        a[22] !== he || a[23] !== ye ? (Ce = {
            config: _e,
            ref: he,
            transform: ye
        }, a[22] = he, a[23] = ye, a[24] = Ce) : Ce = a[24];
        var be = o("react-spring-wwwig").useSpring(Ce),
            ve = o("react-spring-wwwig").useSpringRef(),
            Se;
        a[25] !== ue || a[26] !== me ? (Se = ue ? "translateX(" + r("adjustXValueForTextDirection")(me) + "px)" : "translateX(" + r("adjustXValueForTextDirection")(0) + "px)", a[25] = ue, a[26] = me, a[27] = Se) : Se = a[27];
        var Re;
        a[28] !== ve || a[29] !== Se ? (Re = {
            config: _e,
            ref: ve,
            transform: Se
        }, a[28] = ve, a[29] = Se, a[30] = Re) : Re = a[30];
        var Le = o("react-spring-wwwig").useSpring(Re),
            Ee = o("react-spring-wwwig").useSpringRef(),
            ke, Ie, Te;
        a[31] === Symbol.for("react.memo_cache_sentinel") ? (ke = {
            transform: "translateX(" + r("adjustXValueForTextDirection")(0) + "%)"
        }, Ie = {
            transform: "translateX(" + r("adjustXValueForTextDirection")(-100) + "%)"
        }, Te = {
            transform: "translateX(" + r("adjustXValueForTextDirection")(-100) + "%)"
        }, a[31] = ke, a[32] = Ie, a[33] = Te) : (ke = a[31], Ie = a[32], Te = a[33]);
        var De;
        a[34] !== Ee ? (De = {
            config: _e,
            enter: ke,
            from: Ie,
            leave: Te,
            ref: Ee
        }, a[34] = Ee, a[35] = De) : De = a[35];
        var xe = o("react-spring-wwwig").useTransition(k, De),
            $e = o("react-spring-wwwig").useSpringRef(),
            Pe, Ne, Me;
        a[36] === Symbol.for("react.memo_cache_sentinel") ? (Pe = {
            opacity: 1
        }, Ne = {
            opacity: 0
        }, Me = {
            opacity: 0
        }, a[36] = Pe, a[37] = Ne, a[38] = Me) : (Pe = a[36], Ne = a[37], Me = a[38]);
        var we;
        a[39] !== $e ? (we = {
            config: ge,
            enter: Pe,
            from: Ne,
            leave: Me,
            ref: $e
        }, a[39] = $e, a[40] = we) : we = a[40];
        var Ae = o("react-spring-wwwig").useTransition(k, we),
            Fe = o("react-spring-wwwig").useSpringRef(),
            Oe, Be, We, qe;
        a[41] === Symbol.for("react.memo_cache_sentinel") ? (Oe = {
            opacity: 1
        }, Be = {
            opacity: 0
        }, We = {
            opacity: 1
        }, qe = {
            opacity: 0
        }, a[41] = Oe, a[42] = Be, a[43] = We, a[44] = qe) : (Oe = a[41], Be = a[42], We = a[43], qe = a[44]);
        var Ue;
        a[45] !== Fe ? (Ue = {
            config: _e,
            enter: Oe,
            from: Be,
            initial: We,
            leave: qe,
            ref: Fe
        }, a[45] = Fe, a[46] = Ue) : Ue = a[46];
        var Ve = o("react-spring-wwwig").useTransition(R && !ue, Ue),
            He = o("react-spring-wwwig").useSpringRef(),
            Ge, ze, je, Ke;
        a[47] === Symbol.for("react.memo_cache_sentinel") ? (Ge = {
            transform: "scale(100%)"
        }, ze = {
            transform: "scale(0%)"
        }, je = {
            transform: "scale(100%)"
        }, Ke = {
            transform: "scale(0%)"
        }, a[47] = Ge, a[48] = ze, a[49] = je, a[50] = Ke) : (Ge = a[47], ze = a[48], je = a[49], Ke = a[50]);
        var Qe;
        a[51] !== He ? (Qe = {
            config: _e,
            enter: Ge,
            from: ze,
            initial: je,
            leave: Ke,
            ref: He
        }, a[51] = He, a[52] = Qe) : Qe = a[52];
        var Xe = o("react-spring-wwwig").useTransition(!R || ue, Qe),
            Ye;
        a[53] !== He || a[54] !== ve || a[55] !== he || a[56] !== $e || a[57] !== Ee || a[58] !== Fe ? (Ye = [he, ve, $e, Ee, Fe, He], a[53] = He, a[54] = ve, a[55] = he, a[56] = $e, a[57] = Ee, a[58] = Fe, a[59] = Ye) : Ye = a[59];
        var Je;
        a[60] === Symbol.for("react.memo_cache_sentinel") ? (Je = [0, 0, 0, 0, 0, 0], a[60] = Je) : Je = a[60], o("react-spring-wwwig").useChain(Ye, Je);
        var Ze = ue || !de && !ce,
            et = ue ? "hidden" : "responsive",
            tt;
        a[61] === Symbol.for("react.memo_cache_sentinel") ? (tt = function() {
            return x()
        }, a[61] = tt) : tt = a[61];
        var nt;
        a[62] === Symbol.for("react.memo_cache_sentinel") ? (nt = function() {
            return x()
        }, a[62] = nt) : nt = a[62];
        var rt;
        a[63] !== k || a[64] !== j || a[65] !== L || a[66] !== B || a[67] !== v || a[68] !== i || a[69] !== l || a[70] !== X || a[71] !== U || a[72] !== le || a[73] !== te || a[74] !== F || a[75] !== Ze || a[76] !== se || a[77] !== Xe || a[78] !== A || a[79] !== Le || a[80] !== be || a[81] !== Ae || a[82] !== g || a[83] !== xe || a[84] !== u || a[85] !== Ve ? (rt = c.jsx(r("CometHideLayerOnEscape.react"), {
            onHide: tt,
            children: c.jsx(r("CometOnOutsideClick.react"), {
                onOutsideClick: nt,
                children: function(a) {
                    return c.jsxs("div", {
                        className: "x78zum5 x1q0g3np x1gvbg2u x1qughib x1n2onr6 xleuxlb xxfw5ft x1mh60rb x1f91t4q",
                        "data-testid": void 0,
                        ref: a,
                        children: [c.jsx(r("PolarisIGAnimated.react").div, {
                            className: (e || (e = r("stylex")))(L ? _.mobileNavItemWrapper : i === void 0 && _.navItemWrapper, A && _.navItemWrapperIsAnimating),
                            style: be,
                            children: c.jsxs(r("PolarisIGAnimated.react").div, {
                                className: {
                                    0: "x1o5hw5a xaeubzz x1yvgwvq x13fuv20 x178xt8z x9f619 x78zum5 x1q0g3np xaw8158 x1n2onr6 xh8yej3",
                                    2: "x1yvgwvq x13fuv20 x178xt8z x9f619 x78zum5 x1q0g3np xaw8158 x1n2onr6 xh8yej3",
                                    1: "x1xgvd2v x1o5hw5a xaeubzz x1cy8zhl xvbhtw8 x9f619 x78zum5 xdt5ytf x1gvbg2u x1y1aw1k xpdmqnj xx6bls6 x1g0dm76",
                                    3: "x1xgvd2v x1cy8zhl xvbhtw8 x9f619 x78zum5 xdt5ytf x1gvbg2u x1y1aw1k xpdmqnj xx6bls6 x1g0dm76"
                                } [!!(k != null && !A || v) << 1 | !L << 0],
                                style: babelHelpers.extends({}, Le, {
                                    backgroundColor: i
                                }),
                                children: [!L && c.jsxs("div", babelHelpers.extends({
                                    className: "x2lah0s x1to3lk4 x1n2onr6 xh8yej3"
                                }, r("CometVisualCompletionAttributes").IGNORE_DYNAMIC, {
                                    children: [Ve(function(e, t) {
                                        return t ? c.jsx("div", {
                                            className: "x9f619 x1r3wxaz x9tmck8 xpdmqnj x1l90r2v x1g0dm76 xh8yej3 xxz18i5 x1o0tod x10l6tqk x13vifvy",
                                            children: c.jsx(r("PolarisIGAnimated.react").div, {
                                                style: e,
                                                children: c.jsx(r("PolarisDesktopLogo.react"), {
                                                    onClick: function(t) {
                                                        U(t), l(o("PolarisNavigationActions").setNavSelection(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_HOME))
                                                    }
                                                })
                                            })
                                        }) : null
                                    }), Xe(function(e, t) {
                                        return t ? c.jsx("div", {
                                            className: "xxz18i5 x1o0tod x10l6tqk x13vifvy x1lliihq x14vqqas x1kjsxda x1useyqa",
                                            children: c.jsx(r("PolarisIGAnimated.react").div, {
                                                style: e,
                                                children: c.jsx(r("PolarisNavigationItem.react"), {
                                                    "data-testid": void 0,
                                                    href: o("PolarisRoutes").FEED_PATH,
                                                    icon: c.jsx(r("IGDSIgLogoOutlineIcon.react"), {
                                                        alt: s._( /*BTDS*/ "Instagram"),
                                                        size: 24
                                                    }),
                                                    label: "",
                                                    onClick: U,
                                                    productAttribution: f,
                                                    section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_HOME
                                                })
                                            })
                                        }) : null
                                    })]
                                })), !F && c.jsx(r("PolarisNavigationIcons.react"), {
                                    activeSubpanel: k,
                                    bottomNavigation: L,
                                    handleActivityJewelClick: X,
                                    handleCreationJewelClick: oe,
                                    handleSearchPanelClick: H,
                                    iconSize: 24,
                                    isActivityModalOpen: le,
                                    isCreationMenuOpen: te,
                                    isSearchSubpanelOpen: se,
                                    productAttribution: f,
                                    setActiveSubpanel: I,
                                    viewer: u
                                }), !L && c.jsxs("div", {
                                    className: "xl5mz7h xhuyl8g",
                                    children: [d !== !0 && c.jsxs("div", {
                                        className: "x1azxncr",
                                        children: [n("cr:19790") != null && c.jsx(n("cr:19790"), {
                                            hasPadding: !0,
                                            productAttribution: f,
                                            size: 24
                                        }), n("cr:4632") != null && c.jsx(n("cr:4632"), {
                                            collapsed: Ze,
                                            hasPadding: !0,
                                            productAttribution: f,
                                            size: 24
                                        }), c.jsx(r("PolarisThreadsNavItemWithBadge.react"), {
                                            hasPadding: !0,
                                            isCollapsed: Ze,
                                            productAttribution: f,
                                            size: 24
                                        })]
                                    }), c.jsx(r("PolarisMoreContextMenuNavItem.react"), {
                                        productAttribution: f,
                                        size: 24
                                    }), d === !0 && c.jsx(r("PolarisAlsoFromMetaContextMenuNavItem.react"), {
                                        iconSize: 24,
                                        isCollapsed: Ze,
                                        productAttribution: f
                                    })]
                                })]
                            })
                        }), c.jsx(r("CometErrorBoundary.react"), {
                            fallback: r("emptyFunction").thatReturnsNull,
                            onError: ie,
                            type: "warn",
                            children: !L && xe(function(e, t) {
                                return t !== null && Ae(function(n, o) {
                                    return t === o && c.jsx("div", babelHelpers.extends({}, r("CometVisualCompletionAttributes").IGNORE_DYNAMIC, {
                                        children: c.jsx(r("PolarisIGAnimated.react").div, {
                                            className: "x7goit8 x10l6tqk x1ja2u2z",
                                            style: e,
                                            children: t != null && c.jsx(r("PolarisNavigationSubpanelHeroInteraction.react"), {
                                                activeSubpanel: t,
                                                interactionID: g,
                                                children: c.jsx(r("PolarisSideNavSubpanel.react"), {
                                                    activeSubpanel: t,
                                                    activityFeedEntrypointRef: j,
                                                    closeSubpanel: B,
                                                    transitionStyles: n
                                                })
                                            })
                                        })
                                    }))
                                })
                            })
                        })]
                    })
                }
            })
        }), a[63] = k, a[64] = j, a[65] = L, a[66] = B, a[67] = v, a[68] = i, a[69] = l, a[70] = X, a[71] = U, a[72] = le, a[73] = te, a[74] = F, a[75] = Ze, a[76] = se, a[77] = Xe, a[78] = A, a[79] = Le, a[80] = be, a[81] = Ae, a[82] = g, a[83] = xe, a[84] = u, a[85] = Ve, a[86] = rt) : rt = a[86];
        var ot;
        return a[87] !== et || a[88] !== rt ? (ot = c.jsx(r("PolarisNavLabelDisplayTypeContext").Provider, {
            value: et,
            children: rt
        }), a[87] = et, a[88] = rt, a[89] = ot) : ot = a[89], ot
    }

    function h(e) {
        return !e
    }

    function y(e) {
        return e === o("PolarisNavigationConstants").NavigationSubpanel.Search ? null : o("PolarisNavigationConstants").NavigationSubpanel.Search
    }
    l.default = g
}), 226)