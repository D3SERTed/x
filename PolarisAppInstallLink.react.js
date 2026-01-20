__d("PolarisAppInstallLink.react", ["fbt", "PolarisConfigConstants", "PolarisFastLink.react", "PolarisIgLiteCarbonUpsellsUtils", "PolarisLoggedOutCtaClickLogger", "PolarisNavigationUtils", "PolarisPlatformBadge", "polarisGetAppPlatform", "polarisGetInstallAppHref", "polarisLogAction", "react", "stylex", "usePolarisPageID"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = u.useMemo,
        m = {
            root: {
                marginInlineEnd: "x1xegmmw x1j53mea",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.campaign,
            a = t.children,
            i = t.ctaTypeV2,
            l = t["data-testid"],
            u = t.isDismissible,
            p = u === void 0 ? !1 : u,
            _ = t.isForIGCarbonPath,
            f = t.medium,
            g = t.onClick,
            h = t.platform,
            y = t.role,
            C = t.smallHeight,
            b = t.xstyle,
            v = h != null && h.length > 0 ? h : o("polarisGetAppPlatform").getAppPlatform(),
            S = _ === !0 || o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible(),
            R = r("usePolarisPageID")(),
            L = function(t) {
                g && (g(t), t.isDefaultPrevented()) || (t.preventDefault(), r("polarisLogAction")("appInstallClick", {
                    medium: k(),
                    platform: v,
                    source: n
                }), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_store_open", i, R, {
                    isDismissible: p
                }), o("PolarisNavigationUtils").openURLWithFullPageReload(E()))
            },
            E = function() {
                return S ? o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(n, k(), v) : o("polarisGetInstallAppHref").getInstallAppHref(n, k(), v)
            },
            k = function() {
                return f != null ? f : a != null ? "installLink" : "badge"
            },
            I = d(function() {
                var e, t;
                switch (v) {
                    case o("PolarisConfigConstants").appPlatformTypes.ANDROID:
                        t = s._( /*BTDS*/ "Get it on Google Play"), e = r("PolarisPlatformBadge")("android");
                        break;
                    case o("PolarisConfigConstants").appPlatformTypes.IOS:
                        t = s._( /*BTDS*/ "Download on the App Store"), e = r("PolarisPlatformBadge")("ios");
                        break;
                    case o("PolarisConfigConstants").appPlatformTypes.WINDOWSNT10:
                        t = s._( /*BTDS*/ "Get it from Microsoft"), e = r("PolarisPlatformBadge")("windows_nt_10");
                        break
                }
                var n;
                return e == null || e === "" ? n = null : n = c.jsx("img", {
                    alt: t,
                    className: _ === !0 ? "xwvwv9b" : {
                        0: "",
                        2: "x1vqgdyp",
                        1: "x10w6t97",
                        3: "x10w6t97"
                    } [(C !== !0) << 1 | (C === !0) << 0],
                    src: e
                }), {
                    altText: t,
                    badgeImage: n
                }
            }, [_, v, C]);
        return c.jsx(r("PolarisFastLink.react"), {
            "aria-label": I.altText,
            className: (e || (e = r("stylex")))(m.root, b),
            "data-testid": void 0,
            href: E(),
            onClick: L,
            role: y,
            children: a != null ? a : I.badgeImage
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 226)