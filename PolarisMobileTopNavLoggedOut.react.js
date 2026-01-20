__d("PolarisMobileTopNavLoggedOut.react", ["fbt", "IGDSBox.react", "IGDSIconButton.react", "IGDSIgLogoFilledIcon.react", "IGDSIgLogoOutlineIcon.react", "IGDSInstagramWordmarkFilledIcon.react", "IGRouter_DO_NOT_USE.react", "InstagramODS", "PolarisAppInstallStrings", "PolarisAuthStrings", "PolarisIgLiteCarbonUpsellsUtils", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutCtaImpressionLogger", "PolarisLoggedOutUpsellStrings", "PolarisLoginLogger", "PolarisMobileNavLoggedOutUtils", "PolarisMobileTopNavButtons.react", "PolarisNavigationLayoutContext", "PolarisNavigationReferrerUrlSession", "PolarisRoutes", "PolarisUA", "justknobx", "qex", "react", "react-compiler-runtime", "useCometRouterState", "useCurrentRoute", "usePolarisMinimalProfileIsHeaderMinimized", "usePolarisOpenAppWithHref", "usePolarisPageID", "usePolarisShellProps", "useTriggerLoggedOutDialog"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect,
        p = {
            brandGlyphContainer: {
                width: "x1691je0",
                $$css: !0
            },
            fixedWrapper: {
                height: "xt7dq6l",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                paddingTop: "xyamay9",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x1l90r2v",
                paddingInlineStart: "x1c1uobl",
                userSelect: "x87ps6o",
                zIndex: "x1n327nk",
                $$css: !0
            },
            fixedWrapperBottomBorder: {
                boxShadow: "x1v7lwd7",
                $$css: !0
            }
        };

    function _(e) {
        var t, n = o("react-compiler-runtime").c(88),
            a = r("usePolarisPageID")(),
            i = r("useCurrentRoute")(),
            l = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            c = l.forceHideMobileLoggedOutDialog,
            d = l.forceTransparentTopNav,
            _ = l.topNavPrimaryCTA,
            f = l.topNavSecondaryCTA,
            g = _ === "login" && f === "none",
            h = _ === "signup" && f === "none",
            y = _ === "signup" && f === "login",
            C = r("usePolarisShellProps")(),
            b = C.isGlypHeaderIcon,
            v;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (v = r("qex")._("2047"), n[0] = v) : v = n[0];
        var S = v === !0,
            R;
        n[1] === Symbol.for("react.memo_cache_sentinel") ? (R = r("qex")._("2048"), n[1] = R) : R = n[1];
        var L = R === !0,
            E = S || L;
        r("useTriggerLoggedOutDialog")(c);
        var k = o("usePolarisMinimalProfileIsHeaderMinimized").usePolarisMinimalProfileIsHeaderMinimized(),
            I;
        n[2] === Symbol.for("react.memo_cache_sentinel") ? (I = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible(), n[2] = I) : I = n[2];
        var T = I,
            D = g || h,
            x = r("useCometRouterState")(),
            $;
        if (n[3] !== (i == null ? void 0 : i.tracePolicy) || n[4] !== (i == null ? void 0 : i.url)) {
            var P;
            $ = (i == null ? void 0 : i.tracePolicy) === "polaris.profilePage" && i != null && (P = i.url) != null && P.includes("fbclid=") ? i == null ? void 0 : i.url : null, n[3] = i == null ? void 0 : i.tracePolicy, n[4] = i == null ? void 0 : i.url, n[5] = $
        } else $ = n[5];
        var N = $,
            M = o("PolarisMobileNavLoggedOutUtils").useIsLoggedOutTopNavTransparent(a),
            w = M || d,
            A, F;
        n[6] !== a ? (A = function() {
            o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent("top_nav", a)
        }, F = [a, T], n[6] = a, n[7] = A, n[8] = F) : (A = n[7], F = n[8]), m(A, F);
        var O;
        n[9] !== a ? (O = function(t) {
            e: switch (a) {
                case "resetPassword": {
                    o("PolarisLoginLogger").logLoginEvent({
                        event_name: "account_recovery_page_login_clicked"
                    });
                    break e
                }
                default:
                    o("PolarisLoginLogger").logLoginEvent({
                        event_name: "mobile_nav_login_clicked"
                    }), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("login", "top_nav", a), o("PolarisNavigationReferrerUrlSession").setCurrentUrlInformation(t, a)
            }
        }, n[9] = a, n[10] = O) : O = n[10];
        var B = O,
            W = r("usePolarisOpenAppWithHref")(),
            q = W.href,
            U = W.openApp,
            V;
        n[11] !== U || n[12] !== a ? (V = function(t) {
            t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", "top_nav", a), o("PolarisUA").isDesktop() && r("InstagramODS").incr("web.desktop.app_open_click.PolarisMobileTopNav"), U()
        }, n[11] = U, n[12] = a, n[13] = V) : V = n[13];
        var H = V,
            G;
        n[14] !== a ? (G = function(t) {
            o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", "top_nav", a)
        }, n[14] = a, n[15] = G) : G = n[15];
        var z = G,
            j;
        n[16] !== H || n[17] !== e.history ? (j = function(n) {
            n.preventDefault(), L === !0 ? H(n) : S === !0 && e.history.push(o("PolarisRoutes").FEED_PATH)
        }, n[16] = H, n[17] = e.history, n[18] = j) : j = n[18];
        var K = j,
            Q;
        n[19] === Symbol.for("react.memo_cache_sentinel") ? (Q = s._( /*BTDS*/ "Instagram"), n[19] = Q) : Q = n[19];
        var X = w ? "web-always-white" : "ig-primary-text",
            Y = k ? 116 : 103,
            J;
        n[20] !== X || n[21] !== Y ? (J = u.jsx(r("IGDSInstagramWordmarkFilledIcon.react"), {
            alt: Q,
            color: X,
            size: Y
        }), n[20] = X, n[21] = Y, n[22] = J) : J = n[22];
        var Z = J,
            ee;
        n[23] !== K || n[24] !== Z ? (ee = u.jsx(r("IGDSIconButton.react"), {
            onClick: K,
            padding: 0,
            children: Z
        }), n[23] = K, n[24] = Z, n[25] = ee) : ee = n[25];
        var te = ee,
            ne;
        n[26] !== w ? (ne = w ? u.jsx(r("IGDSIgLogoOutlineIcon.react"), {
            alt: s._( /*BTDS*/ "Instagram"),
            color: "web-always-white",
            size: 34
        }) : u.jsx(r("IGDSIgLogoFilledIcon.react"), {
            alt: s._( /*BTDS*/ "Instagram"),
            size: 34
        }), n[26] = w, n[27] = ne) : ne = n[27];
        var re = ne,
            oe;
        n[28] !== K || n[29] !== re ? (oe = u.jsx(r("IGDSIconButton.react"), {
            onClick: K,
            padding: 0,
            xstyle: p.brandGlyphContainer,
            children: re
        }), n[28] = K, n[29] = re, n[30] = oe) : oe = n[30];
        var ae = oe,
            ie;
        n[31] !== B || n[32] !== z || n[33] !== w || n[34] !== N || n[35] !== x ? (ie = function(t, n, r) {
            var e = t === void 0 ? !1 : t,
                a = n === void 0 ? "login" : n,
                i = r === void 0 ? !0 : r;
            switch (a) {
                case "signup":
                    return u.jsx(o("PolarisMobileTopNavButtons.react").SecondaryCTAButton, {
                        alwaysWhiteText: w,
                        applyMarginEnd: i,
                        disablePadding: e,
                        href: o("PolarisLinkBuilder").buildSignupLink(),
                        isSecondary: !1,
                        label: o("PolarisAuthStrings").RATE_LIMITING_MODAL_SIGNUP_CTA,
                        onClick: z
                    });
                default:
                    return u.jsx(o("PolarisMobileTopNavButtons.react").SecondaryCTAButton, {
                        alwaysWhiteText: w,
                        disablePadding: e,
                        href: o("PolarisLinkBuilder").buildLoginLink(N != null ? N : o("PolarisRoutes").FEED_PATH, {
                            source: "mobile_nav"
                        }),
                        isSecondary: !1,
                        label: o("PolarisLoggedOutUpsellStrings").LOGIN_BUTTON_TEXT,
                        onClick: function() {
                            return B(x)
                        }
                    })
            }
        }, n[31] = B, n[32] = z, n[33] = w, n[34] = N, n[35] = x, n[36] = ie) : ie = n[36];
        var le = ie,
            se;
        if (n[37] !== H || n[38] !== q || n[39] !== a || n[40] !== (i == null || (t = i.rootView) == null || (t = t.props) == null ? void 0 : t.has_background)) {
            var ue;
            se = function() {
                var e;
                return u.jsx(o("PolarisMobileTopNavButtons.react").PrimaryCTAButton, {
                    label: o("PolarisAppInstallStrings").OPEN_APP_TEXT,
                    linkProps: {
                        preventLocalNavigation: !0,
                        url: q
                    },
                    onClick: function(t) {
                        return H(t)
                    },
                    variant: a === "profileCardPage" && (i == null || (e = i.rootView) == null || (e = e.props) == null ? void 0 : e.has_background) === !0 ? "tertiary" : "primary"
                })
            }, n[37] = H, n[38] = q, n[39] = a, n[40] = i == null || (ue = i.rootView) == null || (ue = ue.props) == null ? void 0 : ue.has_background, n[41] = se
        } else se = n[41];
        var ce = se,
            de;
        n[42] !== ce ? (de = ce(), n[42] = ce, n[43] = de) : de = n[43];
        var me = de;
        if (y) {
            var pe;
            n[44] !== ce ? (pe = ce(), n[44] = ce, n[45] = pe) : pe = n[45], me = pe
        } else if (g) {
            var _e;
            n[46] !== le ? (_e = le(!0, "login"), n[46] = le, n[47] = _e) : _e = n[47], me = _e
        } else if (h) {
            var fe;
            n[48] !== le ? (fe = le(!0, "signup"), n[48] = le, n[49] = fe) : fe = n[49], me = fe
        }
        var ge;
        n[50] !== a ? (ge = a === "popularSearchPage" && r("justknobx")._("3585"), n[50] = a, n[51] = ge) : ge = n[51];
        var he = ge,
            ye = he ? "signup" : "login",
            Ce = !he,
            be;
        n[52] !== le || n[53] !== ye || n[54] !== Ce ? (be = le(!1, ye, Ce), n[52] = le, n[53] = ye, n[54] = Ce, n[55] = be) : be = n[55];
        var ve = be,
            Se = w ? "transparent" : "primaryBackground",
            Re = !(w || k || a === "popularSearchPage") && p.fixedWrapperBottomBorder,
            Le;
        n[56] !== Re ? (Le = [p.fixedWrapper, Re], n[56] = Re, n[57] = Le) : Le = n[57];
        var Ee;
        n[58] === Symbol.for("react.memo_cache_sentinel") ? (Ee = {
            className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 x1q0g3np x2lah0s xk390pu x3igimt x1qughib xdj266r x14z9mp xat24cr x1lziwak xexx8yu x18d9i69 xf7dkkf xv54qhq x1n2onr6 x11njtxf"
        }, n[58] = Ee) : Ee = n[58];
        var ke;
        n[59] !== w ? (ke = w && u.jsx("div", {
            className: "x1qjc9v5 x12lflt5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu x1kysglf x162z183 xwya9rg x10l6tqk x11njtxf xh8yej3"
        }), n[59] = w, n[60] = ke) : ke = n[60];
        var Ie;
        n[61] === Symbol.for("react.memo_cache_sentinel") ? (Ie = {
            className: "x6s0dn4 x78zum5"
        }, n[61] = Ie) : Ie = n[61];
        var Te;
        n[62] !== b || n[63] !== k ? (Te = {
            0: {
                className: "x1mnsykr x2lah0s x1aekv1k x1lliihq x6ikm8r x10wlt62 xevxmoj xuxw1ft"
            },
            2: {
                className: "x1mnsykr x2lah0s x90ne7k x1lliihq x6ikm8r x10wlt62 xevxmoj xuxw1ft"
            },
            1: {
                className: "x1rs8ozq x2lah0s x1s1d1n7 x1lliihq x6ikm8r x10wlt62 xevxmoj xuxw1ft"
            },
            3: {
                className: "x1rs8ozq x2lah0s x1s1d1n7 x1lliihq x6ikm8r x10wlt62 xevxmoj xuxw1ft"
            }
        } [(b === !0) << 1 | !!k << 0], n[62] = b, n[63] = k, n[64] = Te) : Te = n[64];
        var De = b === !0 ? E ? ae : re : E ? te : Z,
            xe;
        n[65] === Symbol.for("react.memo_cache_sentinel") ? (xe = s._( /*BTDS*/ "Instagram"), n[65] = xe) : xe = n[65];
        var $e;
        n[66] !== De ? ($e = u.jsxs("div", {
            "data-testid": void 0,
            children: [De, xe]
        }), n[66] = De, n[67] = $e) : $e = n[67];
        var Pe;
        n[68] !== Te || n[69] !== $e ? (Pe = u.jsx("div", babelHelpers.extends({}, Ie, {
            children: u.jsx("div", babelHelpers.extends({}, Te, {
                children: $e
            }))
        })), n[68] = Te, n[69] = $e, n[70] = Pe) : Pe = n[70];
        var Ne;
        n[71] === Symbol.for("react.memo_cache_sentinel") ? (Ne = {
            className: "x6s0dn4 x78zum5 x1q0g3np xp4054r"
        }, n[71] = Ne) : Ne = n[71];
        var Me = !D && ve,
            we;
        n[72] !== D ? (we = {
            0: {},
            1: {
                className: "x1fsd2vl"
            }
        } [!D << 0], n[72] = D, n[73] = we) : we = n[73];
        var Ae;
        n[74] !== we ? (Ae = u.jsx("div", babelHelpers.extends({}, we)), n[74] = we, n[75] = Ae) : Ae = n[75];
        var Fe;
        n[76] !== me || n[77] !== Me || n[78] !== Ae ? (Fe = u.jsxs("div", babelHelpers.extends({}, Ne, {
            "data-testid": void 0,
            children: [Me, Ae, me]
        })), n[76] = me, n[77] = Me, n[78] = Ae, n[79] = Fe) : Fe = n[79];
        var Oe;
        n[80] !== ke || n[81] !== Pe || n[82] !== Fe ? (Oe = u.jsxs("div", babelHelpers.extends({}, Ee, {
            "data-testid": void 0,
            children: [ke, Pe, Fe]
        })), n[80] = ke, n[81] = Pe, n[82] = Fe, n[83] = Oe) : Oe = n[83];
        var Be;
        return n[84] !== Se || n[85] !== Le || n[86] !== Oe ? (Be = u.jsx(r("IGDSBox.react"), {
            color: Se,
            position: "fixed",
            top: !0,
            xstyle: Le,
            children: Oe
        }), n[84] = Se, n[85] = Le, n[86] = Oe, n[87] = Be) : Be = n[87], Be
    }
    var f = o("IGRouter_DO_NOT_USE.react").withIGRouter(_);
    l.default = f
}), 226)