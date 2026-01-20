__d("PolarisLandingForm.react", ["IGDSBox.react", "InstagramODS", "PolarisAuthActionConstants", "PolarisAuthActions", "PolarisAuthLimitedRegistrationHelpers", "PolarisAuthStrings", "PolarisFooter.react", "PolarisIGCoreText", "PolarisIgLiteCarbonUpsellsUtils", "PolarisLandingFormButtonGroup.react", "PolarisLandingFormUtils", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutMobileHomeBrandingContent.react", "PolarisLoggedOutUpsellUtils", "PolarisReactRedux.react", "PolarisRoutePropUtils", "PolarisSignupActions", "PolarisUA", "XPolarisLoginControllerRouteBuilder", "gkx", "react", "react-compiler-runtime", "useCometRouterDispatcher", "usePolarisLOXMobileHomepageDesign", "usePolarisOpenApp", "usePolarisPageID", "usePolarisRouteConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext;

    function m(e, t, n) {
        return {
            primary: {
                label: n.buttonText,
                onClick: n.onClickFn
            },
            secondary: {
                end: {
                    label: o("PolarisAuthStrings").SIGN_UP_BUTTON_TEXT_LOWER_CASE,
                    onClick: t
                },
                start: {
                    label: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT,
                    onClick: e
                }
            }
        }
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(28),
            n = e.ref,
            a = o("PolarisReactRedux.react").useDispatch(),
            i = r("usePolarisPageID")(),
            l = r("useCometRouterDispatcher")(),
            u;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible(), t[0] = u) : u = t[0];
        var c = u,
            p = r("usePolarisLOXMobileHomepageDesign")(),
            _ = p.isLOXMobileHomepageDesign,
            f = r("usePolarisRouteConfig")(),
            g = f.showBrandingPageWithNav,
            h = _ || g === !0,
            y = d(o("PolarisRoutePropUtils").PolarisRoutePropContext),
            C;
        t[1] !== y.routePropQE ? (C = y.routePropQE.getNumber("landing_page_value_prop_variant", 0), t[1] = y.routePropQE, t[2] = C) : C = t[2];
        var b = Number(C),
            v;
        t[3] !== a || t[4] !== i ? (v = function() {
            o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", "full_page", i), o("PolarisAuthLimitedRegistrationHelpers").hasRestrictedRegistration() ? a(o("PolarisSignupActions").setShowRegulatoryConsentModal()) : a(o("PolarisAuthActions").switchAuthType(o("PolarisAuthActionConstants").AUTH.signup))
        }, t[3] = a, t[4] = i, t[5] = v) : v = t[5];
        var S = v,
            R;
        t[6] !== l || t[7] !== a || t[8] !== i ? (R = function() {
            o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("login", "full_page", i), r("gkx")("18606") === !0 ? l == null || l.go(r("XPolarisLoginControllerRouteBuilder").buildUri({
                mtn: !0
            }).toString(), {}) : a(o("PolarisAuthActions").switchAuthType(o("PolarisAuthActionConstants").AUTH.login))
        }, t[6] = l, t[7] = a, t[8] = i, t[9] = R) : R = t[9];
        var L = R,
            E = r("usePolarisOpenApp")(),
            k;
        t[10] !== E || t[11] !== i ? (k = function() {
            o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", "full_page", i), o("PolarisUA").isDesktop() && r("InstagramODS").incr("web.desktop.app_open_click.PolarisLandingForm"), E(c ? {
                utmCampaignDefault: "rootLandingPage",
                utmMedium: "installLink"
            } : void 0)
        }, t[10] = E, t[11] = i, t[12] = k) : k = t[12];
        var I = k,
            T = o("PolarisLoggedOutUpsellUtils").useGetUpsellTextAndAction(I, c),
            D;
        t[13] !== L || t[14] !== S || t[15] !== T ? (D = m(L, S, T), t[13] = L, t[14] = S, t[15] = T, t[16] = D) : D = t[16];
        var x = D,
            $;
        t[17] !== x.primary || t[18] !== x.secondary.end || t[19] !== x.secondary.start || t[20] !== h || t[21] !== I || t[22] !== b || t[23] !== g ? ($ = h ? s.jsxs(s.Fragment, {
            children: [s.jsx(r("PolarisLoggedOutMobileHomeBrandingContent.react"), {
                onLogoClick: I
            }), s.jsx(r("IGDSBox.react"), {
                marginTop: 17,
                children: s.jsx(r("PolarisFooter.react"), {
                    includeLanguageAndCopyright: !0,
                    variant: "centered"
                })
            }), s.jsx("div", babelHelpers.extends({}, {
                0: {
                    className: "x6s0dn4 xm0mo6v xxux13n x1ey2m1c x78zum5 xdt5ytf xtijo5x x1o0tod xl84xjf xixxii4 xh8yej3 x1vjfegm"
                },
                1: {
                    className: "x6s0dn4 xm0mo6v xxux13n x78zum5 xdt5ytf xtijo5x x1o0tod xl84xjf xixxii4 xh8yej3 x1vjfegm xvivwo0"
                }
            } [(g === !0) << 0], {
                children: s.jsx(r("PolarisLandingFormButtonGroup.react"), {
                    isBrandForwardStyle: h,
                    primaryButton: x.primary,
                    secondaryButtonEnd: x.secondary.end,
                    secondaryButtonStart: x.secondary.start
                })
            }))]
        }) : s.jsxs(s.Fragment, {
            children: [s.jsx(r("IGDSBox.react"), {
                marginBottom: 4,
                paddingX: 7,
                position: "relative",
                children: s.jsx(r("PolarisIGCoreText"), {
                    Element: "h1",
                    size: "headline2",
                    textAlign: "center",
                    weight: "normal",
                    children: o("PolarisLandingFormUtils").getLoginValuePropText(b)
                })
            }), s.jsx(r("PolarisLandingFormButtonGroup.react"), {
                primaryButton: x.primary,
                secondaryButtonEnd: x.secondary.end,
                secondaryButtonStart: x.secondary.start
            })]
        }), t[17] = x.primary, t[18] = x.secondary.end, t[19] = x.secondary.start, t[20] = h, t[21] = I, t[22] = b, t[23] = g, t[24] = $) : $ = t[24];
        var P;
        return t[25] !== n || t[26] !== $ ? (P = s.jsx(r("IGDSBox.react"), {
            containerRef: n,
            flex: "grow",
            marginTop: 5,
            position: "relative",
            width: "100%",
            children: $
        }), t[25] = n, t[26] = $, t[27] = P) : P = t[27], P
    }
    l.default = p
}), 98)