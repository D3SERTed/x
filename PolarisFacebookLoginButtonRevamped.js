__d("PolarisFacebookLoginButtonRevamped", ["IGDSBox.react", "IGDSFacebookCircleFilled16Icon.react", "PolarisAuthStrings", "PolarisIGCoreButton.react", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(19),
            n = e.hideFbIcon,
            a = e.isAccountSwitcherOpen,
            i = e.isPrimaryBorderless,
            l = e.isTextOnMediaVariant,
            u = e.onClick,
            c = n === void 0 ? !1 : n,
            d = i === void 0 ? !1 : i,
            m = l === void 0 ? !1 : l,
            p;
        t[0] !== a || t[1] !== d || t[2] !== m ? (p = !o("PolarisUA").isMobile() && !a || m || d, t[0] = a, t[1] = d, t[2] = m, t[3] = p) : p = t[3];
        var _ = p,
            f = o("PolarisUA").isMobile() ? o("PolarisAuthStrings").FB_CONTINUE_BUTTON_TEXT : o("PolarisAuthStrings").FB_LOGIN_BUTTON_TEXT,
            g;
        t[4] !== c || t[5] !== d || t[6] !== m ? (g = !c && s.jsx(r("IGDSBox.react"), {
            marginEnd: 1,
            paddingX: 1,
            position: "relative",
            children: s.jsx(r("IGDSFacebookCircleFilled16Icon.react"), {
                alt: f,
                color: o("PolarisUA").isMobile() && !d ? m === !0 ? "ig-text-on-media" : "web-always-white" : "ig-primary-button",
                size: 20
            })
        }), t[4] = c, t[5] = d, t[6] = m, t[7] = g) : g = t[7];
        var h;
        t[8] !== d ? (h = {
            0: {
                className: "xvs91rp xwhw2v2 x173jzuc"
            },
            1: {
                className: "xvs91rp xwhw2v2 x9bdzbf"
            }
        } [!!(o("PolarisUA").isMobile() && !d) << 0], t[8] = d, t[9] = h) : h = t[9];
        var y;
        t[10] !== h ? (y = s.jsx("span", babelHelpers.extends({}, h, {
            children: f
        })), t[10] = h, t[11] = y) : y = t[11];
        var C;
        t[12] !== g || t[13] !== y ? (C = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            display: "flex",
            justifyContent: "center",
            position: "relative",
            children: [g, y]
        }), t[12] = g, t[13] = y, t[14] = C) : C = t[14];
        var b;
        return t[15] !== _ || t[16] !== u || t[17] !== C ? (b = s.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginEnd: 10,
            marginStart: 10,
            marginTop: 2,
            position: "relative",
            children: s.jsx(r("PolarisIGCoreButton.react"), {
                borderless: _,
                onClick: u,
                children: C
            })
        }), t[15] = _, t[16] = u, t[17] = C, t[18] = b) : b = t[18], b
    }
    l.default = u
}), 98)