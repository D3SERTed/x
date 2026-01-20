__d("PolarisAppsellUnit.react", ["fbt", "IGDSTextVariants.react", "PolarisAppInstallLink.react", "PolarisConfigConstants", "gkx", "polarisGetAppPlatform", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e = o("react-compiler-runtime").c(2),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = s._( /*BTDS*/ "Get the app."), e[0] = t) : t = e[0];
        var n = t,
            r;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = u.jsx("div", {
            className: "x1anpbxc x3aesyq xyorhqc xqsn43r",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                textAlign: "center",
                children: n
            })
        }), e[1] = r) : r = e[1], r
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(21),
            n = e.appInstallCampaign,
            a = e.ctaTypeV2,
            i = e.hideText,
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = o("polarisGetAppPlatform").isWindowsNT() && r("gkx")("25364"), t[0] = l) : l = t[0];
        var s = l,
            d;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (d = {
            className: "x78zum5 xdt5ytf"
        }, t[1] = d) : d = t[1];
        var m;
        t[2] !== i ? (m = i !== !0 && u.jsx(c, {}), t[2] = i, t[3] = m) : m = t[3];
        var p;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = {
            className: "x78zum5 x1b7blni xl56j7k x1anpbxc x14z9mp xyorhqc x1lziwak"
        }, t[4] = p) : p = t[4];
        var _;
        t[5] !== n || t[6] !== a ? (_ = !o("polarisGetAppPlatform").isAndroid() && !s && u.jsx(r("PolarisAppInstallLink.react"), {
            campaign: n,
            ctaTypeV2: a,
            "data-testid": void 0,
            platform: o("PolarisConfigConstants").appPlatformTypes.IOS
        }), t[5] = n, t[6] = a, t[7] = _) : _ = t[7];
        var f;
        t[8] !== n || t[9] !== a ? (f = !o("polarisGetAppPlatform").isIOS() && u.jsx(r("PolarisAppInstallLink.react"), {
            campaign: n,
            ctaTypeV2: a,
            "data-testid": void 0,
            platform: o("PolarisConfigConstants").appPlatformTypes.ANDROID
        }), t[8] = n, t[9] = a, t[10] = f) : f = t[10];
        var g;
        t[11] !== n || t[12] !== a ? (g = s && u.jsx(r("PolarisAppInstallLink.react"), {
            campaign: n,
            ctaTypeV2: a,
            "data-testid": void 0,
            platform: o("PolarisConfigConstants").appPlatformTypes.WINDOWSNT10
        }), t[11] = n, t[12] = a, t[13] = g) : g = t[13];
        var h;
        t[14] !== _ || t[15] !== f || t[16] !== g ? (h = u.jsxs("div", babelHelpers.extends({}, p, {
            children: [_, f, g]
        })), t[14] = _, t[15] = f, t[16] = g, t[17] = h) : h = t[17];
        var y;
        return t[18] !== m || t[19] !== h ? (y = u.jsxs("div", babelHelpers.extends({}, d, {
            children: [m, h]
        })), t[18] = m, t[19] = h, t[20] = y) : y = t[20], y
    }
    l.default = d
}), 226)