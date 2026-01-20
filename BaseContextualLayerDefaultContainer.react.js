__d("BaseContextualLayerDefaultContainer.react", ["LegacyHidden", "react", "stylex", "testID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t) {
        var n = t.children,
            o = t.hidden,
            a = t.presencePayload,
            i = t.ref,
            l = t.stopClickPropagation,
            s = t.testid,
            c = t.xstyle;
        return u.jsx(r("LegacyHidden"), {
            htmlAttributes: babelHelpers.extends({}, r("testID")(s), {
                className: (e || (e = r("stylex")))(c),
                onClick: l === !0 ? function(e) {
                    return e.stopPropagation()
                } : void 0
            }),
            mode: o ? "hidden" : "visible",
            ref: i,
            children: n
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)