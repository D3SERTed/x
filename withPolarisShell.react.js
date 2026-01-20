__d("withPolarisShell.react", ["CometErrorBoundary.react", "CometPlaceholder.react", "PolarisGenericMobileHeader.react", "PolarisHttp500UnexpectedErrorPage.react", "PolarisInstagramMobileLogoTitle.react", "PolarisNavBackButton.react", "PolarisPageMetadata.react", "PolarisPostPageMobileHeader.react", "PolarisShell.react", "react", "react-compiler-runtime", "usePolarisPageTitle.react", "usePolarisRouteConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["collapseNav", "enableTopNavOnMediaStyling", "forceHideMobileLoggedOutDialog", "forceTransparentTopNav", "hideBottomNavigation", "homepageDesignVariant", "mobileHeaderTitle", "mobileHeaderVariant", "pageID", "shellProps", "showBrandingPageWithNav", "topNavPrimaryCTA", "topNavSecondaryCTA"],
        s, u = s || (s = o("react"));

    function c(t) {
        function n(n) {
            var l, s = o("react-compiler-runtime").c(29),
                c = r("usePolarisRouteConfig")(),
                d, m, p, _;
            if (s[0] !== c) {
                var f = c.collapseNav,
                    g = c.enableTopNavOnMediaStyling,
                    h = c.forceHideMobileLoggedOutDialog,
                    y = c.forceTransparentTopNav,
                    C = c.hideBottomNavigation,
                    b = c.homepageDesignVariant,
                    v = c.mobileHeaderTitle,
                    S = c.mobileHeaderVariant,
                    R = c.pageID,
                    L = c.shellProps,
                    E = c.showBrandingPageWithNav,
                    k = c.topNavPrimaryCTA,
                    I = c.topNavSecondaryCTA,
                    T = babelHelpers.objectWithoutPropertiesLoose(c, e);
                d = v, m = S, _ = R, p = T, s[0] = c, s[1] = d, s[2] = m, s[3] = p, s[4] = _
            } else d = s[1], m = s[2], p = s[3], _ = s[4];
            var D = r("usePolarisPageTitle.react")(),
                x = null;
            if (m != null) e: switch (m) {
                case "page_title": {
                    var $;
                    s[5] !== _ ? ($ = u.jsx(r("PolarisNavBackButton.react"), {
                        analyticsContext: _
                    }), s[5] = _, s[6] = $) : $ = s[6];
                    var P;
                    s[7] !== d || s[8] !== $ ? (P = u.jsx(r("PolarisGenericMobileHeader.react"), {
                        leftActions: $,
                        title: d
                    }), s[7] = d, s[8] = $, s[9] = P) : P = s[9], x = P;
                    break e
                }
                case "instagram": {
                    var N;
                    s[10] !== _ ? (N = u.jsx(r("PolarisNavBackButton.react"), {
                        analyticsContext: _
                    }), s[10] = _, s[11] = N) : N = s[11];
                    var M;
                    s[12] === Symbol.for("react.memo_cache_sentinel") ? (M = u.jsx(r("PolarisInstagramMobileLogoTitle.react"), {
                        isLink: !0
                    }), s[12] = M) : M = s[12];
                    var w;
                    s[13] !== N ? (w = u.jsx(r("PolarisGenericMobileHeader.react"), {
                        leftActions: N,
                        title: M
                    }), s[13] = N, s[14] = w) : w = s[14], x = w;
                    break e
                }
                case "post_title": {
                    var A;
                    s[15] === Symbol.for("react.memo_cache_sentinel") ? (A = u.jsx(r("PolarisPostPageMobileHeader.react"), {}), s[15] = A) : A = s[15], x = A
                }
            }
            var F = (l = n.queries) == null ? void 0 : l.seoCrawlingPoolQuery,
                O = D != null,
                B;
            s[16] !== _ || s[17] !== O || s[18] !== D ? (B = u.jsx(r("PolarisPageMetadata.react"), {
                id: _,
                skipAppTitleBreadcrumb: O,
                title: D
            }), s[16] = _, s[17] = O, s[18] = D, s[19] = B) : B = s[19];
            var W;
            s[20] !== n ? (W = u.jsx(r("CometErrorBoundary.react"), {
                fallback: a,
                type: "fatal",
                children: u.jsx(r("CometPlaceholder.react"), {
                    fallback: null,
                    name: i.id,
                    children: u.jsx(t, babelHelpers.extends({}, n))
                })
            }), s[20] = n, s[21] = W) : W = s[21];
            var q;
            return s[22] !== x || s[23] !== p || s[24] !== _ || s[25] !== F || s[26] !== B || s[27] !== W ? (q = u.jsxs(r("PolarisShell.react"), babelHelpers.extends({
                mobileHeader: x,
                pageIdentifier: _
            }, p, {
                seoCrawlingPoolQuery: F,
                children: [B, W]
            })), s[22] = x, s[23] = p, s[24] = _, s[25] = F, s[26] = B, s[27] = W, s[28] = q) : q = s[28], q
        }

        function a() {
            return u.jsx(r("PolarisHttp500UnexpectedErrorPage.react"), {})
        }
        return a.displayName = a.name + " [from " + i.id + "]", n
    }
    l.default = c
}), 98)