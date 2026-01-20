__d("THText.react", ["BaseText.react", "THBrandHighlightContext.react", "THTextConfig", "memoizeWithArgs", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.use,
        c = r("memoizeWithArgs")(function(e, t, n) {
            return o("BaseText.react").createBaseTextComponent(o("THTextConfig").createTHTextConfig(e, t, n))
        }, function(e, t, n) {
            return e + ":" + t.toString() + ":" + n
        });

    function d(e) {
        var t = e.applyNegativeMargins,
            n = t === void 0 ? !1 : t,
            o = e.children,
            a = e.color,
            i = a === void 0 ? "primary" : a,
            l = e.dir,
            d = l === void 0 ? "auto" : l,
            m = e.elementType,
            p = e.fontFamily,
            _ = p === void 0 ? "default" : p,
            f = e.id,
            g = e.maxLines,
            h = g === void 0 ? 0 : g,
            y = e.ref,
            C = e.testid,
            b = e.textAlign,
            v = e.translate,
            S = e.type,
            R = S === void 0 ? "body1" : S,
            L = e.weight,
            E = L === void 0 ? "normal" : L,
            k = e.wrap,
            I = e.xstyle,
            T = u(r("THBrandHighlightContext.react")),
            D = c(E, n, _);
        return s.jsx(D, {
            alignment: b,
            colorName: (T == null ? void 0 : T.inHighlightOverlay) === !0 ? "brandHighlightedText" : i,
            dir: d,
            elementType: m,
            id: f,
            lines: h,
            ref: y,
            styleName: R,
            testid: void 0,
            translate: v,
            wrap: k,
            xstyle: I,
            children: o
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)