__d("XMDSListCellTextPairing.react", ["XMDSText.react", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            subtitleText: {
                marginBottom: "xjpr12u",
                paddingTop: "x1nn3v0j",
                $$css: !0
            },
            subtitleTextOverride: {
                paddingTop: "x889kno",
                $$css: !0
            },
            titleText: {
                marginBottom: "xjpr12u",
                paddingTop: "x1nn3v0j",
                $$css: !0
            },
            topText: {
                marginBottom: "x1e56ztr",
                $$css: !0
            }
        },
        c = {
            dense: "body",
            regular: "primaryLabel"
        },
        d = {
            dense: "bodyEmphasized",
            regular: "primaryLabelEmphasized"
        },
        m = {
            dense: "meta",
            regular: "body"
        };

    function p(e) {
        var t = e.density,
            n = t === void 0 ? "regular" : t,
            o = e.selectedColorScheme,
            a = e.state,
            i = e.subtitle,
            l = e.subtitleColor,
            p = l === void 0 ? "secondaryText" : l,
            _ = e.subtitleMaxLines,
            f = e.title,
            g = e.titleColor,
            h = g === void 0 ? "primaryText" : g,
            y = e.titleId,
            C = e.titleMaxLines,
            b = e.topText,
            v = e.topTextColor,
            S = v === void 0 ? "secondaryText" : v,
            R = e.topTextMaxLines,
            L = r("useCurrentDisplayMode")(),
            E = L === "dark",
            k = a === "selected" && o === "accent";
        return s.jsxs(s.Fragment, {
            children: [b != null ? s.jsx(r("XMDSText.react"), {
                color: a === "disabled" ? "disabledText" : a === "selected" ? o === "accent" ? "navListSelectedAccentText" : "primaryDeemphasizedButtonText" : S,
                maxLines: R,
                textStyle: "meta",
                xstyle: u.topText,
                children: b
            }) : null, f != null ? s.jsx(r("XMDSText.react"), {
                asBox: !0,
                color: a === "disabled" ? "disabledText" : a === "selected" ? o === "accent" ? "navListSelectedAccentText" : "primaryDeemphasizedButtonText" : h,
                id: y,
                maxLines: C,
                textStyle: k && E ? d[n] : c[n],
                xstyle: u.titleText,
                children: f
            }) : null, i != null ? s.jsx(r("XMDSText.react"), {
                asBox: !0,
                color: a === "disabled" ? "disabledText" : k ? "primaryText" : p,
                maxLines: _,
                textStyle: m[n],
                xstyle: [u.subtitleText, f != null && u.subtitleTextOverride],
                children: i
            }) : null]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)