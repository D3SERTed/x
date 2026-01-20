__d("PolarisUpdateRiskyContactpointPage.react", ["fbt", "IGDSActionDialog.react", "IGDSBox.react", "IGDSButton.react", "IGDSDialogFooterPrism.react", "IGDSTextVariants.react", "Image.react", "goForceFullPageRedirectTo", "react", "react-compiler-runtime", "useAccountsCenterUrl", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useCallback;

    function d() {
        var e = o("react-compiler-runtime").c(22),
            t = r("useCurrentDisplayMode")(),
            n = o("useAccountsCenterUrl").useAccountsCenterUrl(),
            a;
        if (e[0] !== n) {
            var i;
            a = n == null || (i = n.setPath("/personal_info/contact_points/")) == null || (i = i.addQueryParam("contact_point_type", "email")) == null || (i = i.addQueryParam("dialog_type", "add_contact_point")) == null ? void 0 : i.toString(), e[0] = n, e[1] = a
        } else a = e[1];
        var l = a,
            c;
        e[2] !== l ? (c = function() {
            l != null && r("goForceFullPageRedirectTo")(l)
        }, e[2] = l, e[3] = c) : c = e[3];
        var d = c,
            m = t === "dark" ? "https://static.xx.fbcdn.net/assets/?set=ig_illustrations&name=illo-add-email-refresh&density=1&mode=dark" : "https://static.xx.fbcdn.net/assets/?set=ig_illustrations&name=illo-add-email-refresh&density=1&mode=light",
            p;
        e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = {
            className: "x6s0dn4 x78zum5 x1dr59a3 xl56j7k xh8yej3"
        }, e[4] = p) : p = e[4];
        var _, f;
        e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
            className: "xwxc41k x13jy36j x64bnmy x1p5oq8j x2b8uid"
        }, f = {
            className: "xod5an3"
        }, e[5] = _, e[6] = f) : (_ = e[5], f = e[6]);
        var g;
        e[7] !== m ? (g = u.jsx(r("IGDSBox.react"), {
            direction: "row",
            justifyContent: "center",
            marginBottom: 8,
            marginTop: 2,
            width: "100%",
            children: u.jsx(r("Image.react"), {
                src: m
            })
        }), e[7] = m, e[8] = g) : g = e[8];
        var h;
        e[9] === Symbol.for("react.memo_cache_sentinel") ? (h = u.jsx(o("IGDSTextVariants.react").IGDSTextHeadline1, {
            children: s._( /*BTDS*/ "Your email may not be secure")
        }), e[9] = h) : h = e[9];
        var y;
        e[10] !== g ? (y = u.jsxs("div", babelHelpers.extends({}, f, {
            children: [g, h]
        })), e[10] = g, e[11] = y) : y = e[11];
        var C;
        e[12] === Symbol.for("react.memo_cache_sentinel") ? (C = {
            className: "x37zpob x1y1aw1k"
        }, e[12] = C) : C = e[12];
        var b;
        e[13] === Symbol.for("react.memo_cache_sentinel") ? (b = u.jsx("div", babelHelpers.extends({}, C, {
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                children: s._( /*BTDS*/ "The email address associated with your account may be at risk. Add a different email now to secure your account.")
            })
        })), e[13] = b) : b = e[13];
        var v;
        e[14] !== y ? (v = u.jsxs("div", babelHelpers.extends({}, _, {
            children: [y, b]
        })), e[14] = y, e[15] = v) : v = e[15];
        var S;
        e[16] === Symbol.for("react.memo_cache_sentinel") ? (S = s._( /*BTDS*/ "Update email address"), e[16] = S) : S = e[16];
        var R;
        e[17] !== d ? (R = u.jsx(r("IGDSBox.react"), {
            marginEnd: 2,
            marginStart: 2,
            children: u.jsx(r("IGDSDialogFooterPrism.react"), {
                primary: u.jsx(r("IGDSButton.react"), {
                    label: S,
                    onClick: d,
                    size: "large"
                }),
                variant: "vertical"
            })
        }), e[17] = d, e[18] = R) : R = e[18];
        var L;
        return e[19] !== v || e[20] !== R ? (L = u.jsx("div", babelHelpers.extends({}, p, {
            children: u.jsxs(r("IGDSActionDialog.react"), {
                children: [v, R]
            })
        })), e[19] = v, e[20] = R, e[21] = L) : L = e[21], L
    }
    l.default = d
}), 226)