__d("PolarisThreadsNavItem.react", ["BarcelonaGrowthIntegrationTapFalcoEvent", "ConstUriUtils", "IGDSBarcelonaLogoIcon.react", "IGDSExternalLinkPanoOutline24Icon.react", "InstagramUserAgent", "PolarisNavigationItem.react", "PolarisThreadsNavItemLinkBuilder", "THXBarcelonaPreloadsWebInstallControllerRouteBuilder", "gkx", "goForceFullPageRedirectTo", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback;

    function c(e) {
        var t = o("react-compiler-runtime").c(16),
            n = e.badge,
            a = e.disableLabelTransition,
            i = e.hasPadding,
            l = e.isCollapsed,
            u = e.productAttribution,
            c = e.size,
            d = a === void 0 ? !1 : a,
            m = l === void 0 ? !1 : l,
            p, _;
        if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
            var f;
            _ = o("PolarisThreadsNavItemLinkBuilder").buildThreadsFeedURL(), p = (f = r("THXBarcelonaPreloadsWebInstallControllerRouteBuilder").buildUri({
                fallback_url: _,
                login_status: "loggedin",
                utm_campaign: "PreloadsIGWebLoggedInBadge",
                utm_medium: "LoggedInBadge",
                utm_source: "IGWeb"
            }).qualifyDomain(o("ConstUriUtils").getUri("https://www.threads.com/"))) == null || (f = f.stripTrailingSlash()) == null ? void 0 : f.toString(), t[0] = p, t[1] = _
        } else p = t[0], _ = t[1];
        var g = p,
            h;
        t[2] !== n ? (h = function() {
            r("BarcelonaGrowthIntegrationTapFalcoEvent").log(function() {
                return {
                    interaction_source: "ig_web_nav",
                    interaction_string: n != null ? "with_badge" : "no_badge",
                    module: "www"
                }
            }), r("InstagramUserAgent").is_android && g != null && r("gkx")("6072") && r("goForceFullPageRedirectTo")(g)
        }, t[2] = n, t[3] = h) : h = t[3];
        var y = h,
            C = i === !0,
            b;
        t[4] !== m ? (b = m ? null : s.jsx(r("IGDSExternalLinkPanoOutline24Icon.react"), {
            alt: "",
            color: "ig-secondary-icon",
            size: 16
        }), t[4] = m, t[5] = b) : b = t[5];
        var v;
        t[6] !== c ? (v = s.jsx(r("IGDSBarcelonaLogoIcon.react"), {
            alt: "",
            size: c
        }), t[6] = c, t[7] = v) : v = t[7];
        var S;
        return t[8] !== n || t[9] !== d || t[10] !== y || t[11] !== u || t[12] !== C || t[13] !== b || t[14] !== v ? (S = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuThreadsClick",
            badge: n,
            disableLabelTransition: d,
            hasPadding: C,
            hoverEndAdornment: b,
            href: r("InstagramUserAgent").is_android && g != null && r("gkx")("6073") ? void 0 : _,
            icon: v,
            label: "Threads",
            onClick: y,
            productAttribution: u,
            target: r("InstagramUserAgent").is_android && g != null && r("gkx")("6073") ? void 0 : "_blank"
        }), t[8] = n, t[9] = d, t[10] = y, t[11] = u, t[12] = C, t[13] = b, t[14] = v, t[15] = S) : S = t[15], S
    }
    l.default = c
}), 98)