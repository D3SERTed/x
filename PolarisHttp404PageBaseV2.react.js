__d("PolarisHttp404PageBaseV2.react", ["fbt", "CometRouteURL", "IGDSBox.react", "IGDSButton.react", "IGDSErrorPanoOutlineIcon.react", "IGDSInstagramWordmarkFilledIcon.react", "IGDSText.react", "IGDSTextVariants.react", "InstagramODS", "PolarisAppInstallStrings", "PolarisConfig", "PolarisErrorPageStrings", "PolarisFBConnectHelpers", "PolarisFacebookLoginButtonRevamped", "PolarisFastLink.react", "PolarisGenericStrings", "PolarisIsLoggedIn", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutUpsellStrings", "PolarisLoginLogger", "PolarisPageConstants", "PolarisPageMetadata.react", "PolarisReclaimAccountPageStrings", "PolarisRoutes", "PolarisShell.react", "PolarisUA", "qex", "react", "react-compiler-runtime", "useCometRouterDispatcher", "usePolarisOpenApp"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect,
        p = c.useMemo,
        _ = {
            tap_point: "topnav-link"
        },
        f = "httpErrorPage";

    function g(e) {
        var t = o("react-compiler-runtime").c(62),
            n = e.error,
            a = e.is500ErrorPage,
            i = e.pageType,
            l = a === void 0 ? !1 : a,
            c = r("useCometRouterDispatcher")(),
            d;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (d = o("PolarisIsLoggedIn").isLoggedIn(), t[0] = d) : d = t[0];
        var p = d,
            g;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (g = r("qex")._("3201"), t[1] = g) : g = t[1];
        var b = g === !0,
            v;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (v = [], t[2] = v) : v = t[2], m(C, v);
        var S;
        e: switch (i) {
            case o("PolarisPageConstants").PageType.CLIPS_TAB: {
                S = "Reel";
                break e
            }
            case o("PolarisPageConstants").PageType.MEDIA: {
                S = "Post";
                break e
            }
            case o("PolarisPageConstants").PageType.PROFILE: {
                S = "Profile";
                break e
            }
            default:
                S = "Page"
        }
        var R = S,
            L;
        t[3] !== R ? (L = o("PolarisGenericStrings").errorPageTitle(R), t[3] = R, t[4] = L) : L = t[4];
        var E = L,
            k = r("usePolarisOpenApp")(),
            I;
        t[5] !== k ? (I = function() {
            k({
                originalPath: o("PolarisRoutes").FEED_PATH
            })
        }, t[5] = k, t[6] = I) : I = t[6];
        var T = I,
            D;
        t[7] !== c ? (D = function(t) {
            c == null || c.go(t, {})
        }, t[7] = c, t[8] = D) : D = t[8];
        var x = D,
            $;
        e: {
            if (p) {
                var P;
                t[9] !== x ? (P = {
                    label: o("PolarisGenericStrings").SEE_MORE_ON_INSTAGRAM_TEXT,
                    onClick: function() {
                        x("/")
                    }
                }, t[9] = x, t[10] = P) : P = t[10], $ = P;
                break e
            }
            if (o("PolarisUA").isMobile()) {
                var N;
                t[11] !== T ? (N = {
                    label: o("PolarisAppInstallStrings").OPEN_INSTAGRAM,
                    onClick: function() {
                        o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", "full_page", f, {}), o("PolarisUA").isDesktop() && r("InstagramODS").incr("web.desktop.app_open_click.PolarisHttp404PageBaseV2"), T()
                    }
                }, t[11] = T, t[12] = N) : N = t[12], $ = N;
                break e
            }
            var M;t[13] !== x ? (M = {
                label: o("PolarisLoggedOutUpsellStrings").DEFAULT_TITLE_SIGN_UP,
                onClick: function() {
                    o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", "full_page", f), x(o("PolarisLinkBuilder").buildSignupLink())
                }
            }, t[13] = x, t[14] = M) : M = t[14],
            $ = M
        }
        var w = $,
            A;
        if (p) {
            var F;
            t[15] !== T ? (F = {
                label: o("PolarisAppInstallStrings").OPEN_APP_TEXT,
                onClick: T
            }, t[15] = T, t[16] = F) : F = t[16], A = F
        } else {
            var O;
            t[17] !== x ? (O = {
                label: o("PolarisLoggedOutUpsellStrings").SIGNUP_BUTTON_SENTENCE_CASE_TEXT,
                onClick: function() {
                    o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", "full_page", f), x(o("PolarisLinkBuilder").buildSignupLink())
                }
            }, t[17] = x, t[18] = O) : O = t[18], A = O
        }
        var B = A,
            W = y,
            q = o("CometRouteURL").useRouteURLPath(),
            U;
        t[19] !== q ? (U = function(t) {
            t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("fb_connect", "embedded_dialog", f), o("PolarisFBConnectHelpers").redirectToFBOAuth(q, f)
        }, t[19] = q, t[20] = U) : U = t[20];
        var V = U,
            H = h,
            G = p || !o("PolarisUA").isMobile() ? o("PolarisGenericStrings").ERROR_404_DESCRIPTION : o("PolarisGenericStrings").ERROR_404_DESCRIPTION_WITH_UPSELL;
        o("PolarisConfig").isLoggedOutUser() && l && (G = o("PolarisUA").isMobile() ? o("PolarisErrorPageStrings").LOX_500_ERROR_PAGE_MWEB_GENERIC_DESCRIPTION : o("PolarisErrorPageStrings").LOX_500_ERROR_PAGE_DESKTOP_GENERIC_DESCRIPTION);
        var z = null,
            j;
        t[28] !== l ? (j = l ? o("PolarisUA").isDesktop() : o("PolarisUA").isMobile() || !p, t[28] = l, t[29] = j) : j = t[29];
        var K = j,
            Q;
        t[30] === Symbol.for("react.memo_cache_sentinel") ? (Q = {
            className: "x6s0dn4 x78zum5 xdt5ytf"
        }, t[30] = Q) : Q = t[30];
        var X;
        t[31] !== E ? (X = u.jsx(r("PolarisPageMetadata.react"), {
            id: f,
            title: E
        }), t[31] = E, t[32] = X) : X = t[32];
        var Y;
        t[33] !== K ? (Y = K && u.jsx("div", {
            className: "x1gnnqk1 x78zum5 xl56j7k xyamay9 xyri2b xsag5q8 x1c1uobl xixxii4 x13vifvy xh8yej3 xugq6lx",
            children: u.jsxs(r("IGDSBox.react"), {
                direction: "row",
                display: "flex",
                justifyContent: "between",
                maxWidth: "935px",
                paddingX: 5,
                top: !0,
                width: "100%",
                children: [u.jsx(r("PolarisFastLink.react"), {
                    href: o("PolarisLinkBuilder").buildSignupLink(),
                    onClick: W,
                    productAttribution: _,
                    children: u.jsx(r("IGDSInstagramWordmarkFilledIcon.react"), {
                        alt: s._( /*BTDS*/ "Instagram"),
                        color: "ig-primary-text",
                        size: 103
                    })
                }), !p && u.jsx(r("IGDSButton.react"), {
                    href: o("PolarisLinkBuilder").buildLoginLink(o("PolarisRoutes").FEED_PATH, {
                        source: "mobile_nav"
                    }),
                    label: o("PolarisReclaimAccountPageStrings").LOGIN_BUTTON_TEXT,
                    onClick: H,
                    size: "small",
                    variant: "primary_link"
                })]
            })
        }), t[33] = K, t[34] = Y) : Y = t[34];
        var J;
        t[35] === Symbol.for("react.memo_cache_sentinel") ? (J = {
            className: "x6s0dn4 xnz67gz x1c9tyrk xeusxvb x1pahc9y x1ertn4p x78zum5 x14z7g9a xl56j7k x1gslohp x14z9mp x1hq5gj4 x1lziwak x7mnju"
        }, t[35] = J) : J = t[35];
        var Z;
        t[36] === Symbol.for("react.memo_cache_sentinel") ? (Z = u.jsx("div", babelHelpers.extends({}, J, {
            children: u.jsx(r("IGDSErrorPanoOutlineIcon.react"), {
                alt: s._( /*BTDS*/ "error")
            })
        })), t[36] = Z) : Z = t[36];
        var ee;
        t[37] !== E ? (ee = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            children: u.jsx(r("IGDSText.react"), {
                size: "headline2",
                textAlign: "center",
                weight: "semibold",
                children: E
            })
        }), t[37] = E, t[38] = ee) : ee = t[38];
        var te;
        t[39] !== G ? (te = u.jsx(r("IGDSBox.react"), {
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                textAlign: "center",
                children: G
            })
        }), t[39] = G, t[40] = te) : te = t[40];
        var ne;
        t[41] !== ee || t[42] !== te ? (ne = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "column",
            display: "flex",
            marginBottom: 6,
            paddingX: 8,
            children: [Z, ee, te]
        }), t[41] = ee, t[42] = te, t[43] = ne) : ne = t[43];
        var re;
        t[44] !== w.label || t[45] !== w.onClick ? (re = u.jsx(r("IGDSButton.react"), {
            label: w.label,
            onClick: w.onClick,
            size: "large",
            variant: "primary"
        }), t[44] = w.label, t[45] = w.onClick, t[46] = re) : re = t[46];
        var oe;
        t[47] !== V || t[48] !== l || t[49] !== B ? (oe = o("PolarisUA").isMobile() && (l ? u.jsx(r("IGDSButton.react"), {
            label: B.label,
            onClick: B.onClick,
            variant: "primary_link"
        }) : b ? null : u.jsx(r("PolarisFacebookLoginButtonRevamped"), {
            hideFbIcon: !0,
            isPrimaryBorderless: !0,
            onClick: V
        })), t[47] = V, t[48] = l, t[49] = B, t[50] = oe) : oe = t[50];
        var ae;
        t[51] !== re || t[52] !== oe ? (ae = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "column",
            display: "flex",
            rowGap: 3,
            children: [re, oe]
        }), t[51] = re, t[52] = oe, t[53] = ae) : ae = t[53];
        var ie;
        t[54] !== z || t[55] !== ne || t[56] !== ae ? (ie = u.jsxs(r("IGDSBox.react"), {
            display: "flex",
            height: "100vh",
            justifyContent: o("PolarisUA").isMobile() ? "start" : "center",
            maxWidth: "935px",
            paddingY: o("PolarisUA").isMobile() ? 12 : 0,
            children: [ne, ae, z]
        }), t[54] = z, t[55] = ne, t[56] = ae, t[57] = ie) : ie = t[57];
        var le;
        return t[58] !== X || t[59] !== Y || t[60] !== ie ? (le = u.jsx(r("PolarisShell.react"), {
            hideFooter: !0,
            hideNavigation: !p,
            pageIdentifier: f,
            children: u.jsxs("div", babelHelpers.extends({}, Q, {
                children: [X, Y, ie]
            }))
        }), t[58] = X, t[59] = Y, t[60] = ie, t[61] = le) : le = t[61], le
    }

    function h() {
        o("PolarisLoginLogger").logLoginEvent({
            event_name: o("PolarisUA").isMobile() ? "mobile_nav_login_clicked" : "desktop_nav_login_clicked"
        }), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("login", "top_nav", f)
    }

    function y() {
        o("PolarisUA").isMobile() ? r("InstagramODS").incr("web.navigation.click.mobile.logo") : r("InstagramODS").incr("web.navigation.click.desktop.logo")
    }

    function C() {
        r("InstagramODS").incr("web.error_page.render")
    }
    l.default = g
}), 226)