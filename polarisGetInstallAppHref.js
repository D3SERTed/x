__d("polarisGetInstallAppHref", ["InstagramQueryParamsHelper", "PHPQuerySerializer", "PolarisConfigConstants", "PolarisDeviceOrMachineId", "PolarisIsLoggedIn", "PolarisLinkBuilder", "URI", "isStringNullOrEmpty", "justknobx", "polarisGetAppPlatform"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u(t, n, a, i) {
        a === void 0 && (a = o("polarisGetAppPlatform").getAppPlatform());
        var l, u = r("isStringNullOrEmpty")(t) ? "unknown" : t,
            c = o("PolarisIsLoggedIn").isLoggedIn() ? "li" : "lo",
            d = r("justknobx")._("3146") ? new(e || (e = r("URI")))(window.location.href).getQueryData().utm_source : null,
            m = r("isStringNullOrEmpty")(d) ? a === o("PolarisConfigConstants").appPlatformTypes.IOS ? "igweb" : "instagramweb" : d,
            p = r("justknobx")._("3146") ? new(e || (e = r("URI")))(window.location.href).getQueryData().utm_campaign : u;
        switch (a) {
            case o("PolarisConfigConstants").appPlatformTypes.IOS: {
                l = new(e || (e = r("URI")))(o("PolarisConfigConstants").appleAppStoreUrl);
                var _ = m + "." + p;
                return r("isStringNullOrEmpty")(n) || (_ += "." + n), l.addQueryData({
                    ct: _,
                    mt: "8",
                    pt: "428156",
                    vt: c
                }), l.toString()
            }
            case o("PolarisConfigConstants").appPlatformTypes.ANDROID: {
                var f, g = o("PolarisConfigConstants").googlePlayUrl;
                i === "InstagramLiteCarbon" && (g = o("PolarisConfigConstants").googlePlayInstagramLiteCarbonUrl), l = new(e || (e = r("URI")))(g);
                var h = {
                        ig_mid: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                        utm_campaign: p != null ? p : u,
                        utm_content: c,
                        utm_source: m
                    },
                    y = o("InstagramQueryParamsHelper").getQueryParams(location.search),
                    C = y == null ? void 0 : y.gclid;
                r("isStringNullOrEmpty")(C) || (h.gclid = C);
                var b = (f = y == null ? void 0 : y.igshid) != null ? f : y == null ? void 0 : y.igsh;
                return r("isStringNullOrEmpty")(b) || (h.igshid = b), r("isStringNullOrEmpty")(n) || (h.utm_medium = n), r("isStringNullOrEmpty")(document.referrer) || (h.original_referrer = document.referrer), l.addQueryData({
                    referrer: (s || (s = r("PHPQuerySerializer"))).serialize(h)
                }), l.toString()
            }
            case o("PolarisConfigConstants").appPlatformTypes.WINDOWSPHONE:
                return o("PolarisConfigConstants").windowsPhoneAppStoreUrl;
            case o("PolarisConfigConstants").appPlatformTypes.WINDOWSNT10:
                return o("PolarisLinkBuilder").buildMicrosoftPopupStoreLink.apply(void 0, [encodeURIComponent(window.location.hostname.toLowerCase())].concat([window.screenLeft, window.screenTop, window.outerWidth, window.outerHeight].map(function(e) {
                    return Math.floor(e * window.devicePixelRatio)
                })));
            default:
                return o("PolarisConfigConstants").unknownDownloadUrl
        }
    }

    function c(e, t, n) {
        return n === void 0 && (n = o("polarisGetAppPlatform").getAppPlatform()), u(e, t, n, "InstagramLiteCarbon")
    }
    l.getInstallAppHref = u, l.getInstallIGLiteCarbonAppHref = c
}), 98)