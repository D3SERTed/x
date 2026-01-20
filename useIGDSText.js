__d("useIGDSText", ["BaseText.react", "IGDSTextConfig", "memoizeWithArgs", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            breakWord: {
                overflowWrap: "x1mzt3pk",
                whiteSpace: "xeaf4i8",
                $$css: !0
            },
            label: {
                alignItems: "x6s0dn4",
                boxSizing: "x9f619",
                cursor: "x1ypdohk",
                marginTop: "x1gslohp",
                $$css: !0
            },
            lineThrough: {
                textDecoration: "xmqliwb",
                $$css: !0
            },
            multipleWhiteSpacesAllowed: {
                whiteSpace: "x126k92a",
                $$css: !0
            },
            root: {
                marginTop: "x10wh9bi",
                marginInlineEnd: "xpm28yp",
                marginBottom: "x8viiok",
                marginInlineStart: "x1o7cslx",
                $$css: !0
            }
        },
        c = r("memoizeWithArgs")(function(e, t, n) {
            return o("BaseText.react").createBaseTextComponent(o("IGDSTextConfig").createIGDSTextConfig(e, t, n))
        }, function(e, t) {
            return e + ":" + t.toString()
        });

    function d(e) {
        var t = e.breakWord,
            n = t === void 0 ? !1 : t,
            r = e.children,
            o = e.color,
            a = o === void 0 ? "primaryText" : o,
            i = e.decoration,
            l = e.dir,
            d = l === void 0 ? "auto" : l,
            m = e.elementType,
            p = e.id,
            _ = e.labelFor,
            f = e.maxLines,
            g = f === void 0 ? 0 : f,
            h = e.multipleWhiteSpacesAllowed,
            y = h === void 0 ? !1 : h,
            C = e.prism_DO_NOT_USE,
            b = C === void 0 ? !1 : C,
            v = e.size,
            S = v === void 0 ? "body" : v,
            R = e.testid,
            L = e.textAlign,
            E = L === void 0 ? "inherit" : L,
            k = e.weight,
            I = k === void 0 ? "normal" : k,
            T = e.zeroMargin,
            D = T === void 0 ? !1 : T,
            x = c(I, D, b);
        return s.jsx(x, {
            alignment: E,
            colorName: a,
            dir: d,
            elementType: m,
            htmlFor: _,
            id: p,
            lines: g,
            styleName: S,
            testid: void 0,
            xstyle: [u.root, n && u.breakWord, i === "line-through" && u.lineThrough, m === "label" && u.label, y && u.multipleWhiteSpacesAllowed],
            children: r
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)