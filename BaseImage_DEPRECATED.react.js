__d("BaseImage_DEPRECATED.react", ["BaseIsDecorativeContext", "CometSSRBackgroundImageUtils", "CometVisualCompletionAttributes", "RecoverableViolationWithComponentStack.react", "coerceImageishSprited", "coerceImageishURL", "joinClasses", "mergeRefs", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "alt", "testid"],
        s = ["height", "src", "style", "width"],
        u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useEffect,
        _ = d.useMemo,
        f = d.useRef;

    function g(e) {
        return e != null && typeof e == "string" && e !== "" && e !== "[object Object]"
    }

    function h(t) {
        var n = t.ref,
            a = t.alt,
            i = t.testid,
            l = babelHelpers.objectWithoutPropertiesLoose(t, e),
            u = l.onLoad,
            d = l.src,
            h = f(null),
            y = _(function() {
                return r("mergeRefs")(h, n)
            }, [h, n]);
        o("CometSSRBackgroundImageUtils").processSpritedImagesForSSRPreload(d);
        var C = r("coerceImageishSprited")(d),
            b = r("coerceImageishURL")(d),
            v = m(r("BaseIsDecorativeContext")),
            S = a === "" && v === !0 ? !0 : void 0;
        if (p(function() {
                var e;
                u != null && h.current instanceof HTMLImageElement && (e = h.current) != null && e.complete && u()
            }, [u, d]), b != null && b.uri != null) return g(b.uri) ? c.jsx("img", babelHelpers.extends({}, l, {
            alt: a != null ? a : "",
            "aria-hidden": S,
            "data-testid": void 0,
            height: l.height != null ? l.height : b.height,
            ref: y,
            src: b.uri,
            width: l.width != null ? l.width : b.width
        })) : c.jsx(r("RecoverableViolationWithComponentStack.react"), {
            errorMessage: "Invalid src provided as imageish uri",
            projectName: "comet_ui"
        });
        if (C != null) {
            var R = l.height,
                L = l.src,
                E = l.style,
                k = l.width,
                I = babelHelpers.objectWithoutPropertiesLoose(l, s);
            return c.jsx("i", babelHelpers.extends({}, r("CometVisualCompletionAttributes").CSS_IMG, I, {
                "aria-hidden": S,
                "aria-label": a === "" ? null : a,
                className: r("joinClasses")(l.className, C.type === "css" ? C.className : void 0),
                "data-testid": void 0,
                ref: y,
                role: a === "" ? null : "img",
                style: C.type === "cssless" ? babelHelpers.extends({}, E, C.style) : E
            }))
        }
        if (!g(l.src)) return c.jsx(r("RecoverableViolationWithComponentStack.react"), {
            errorMessage: "Invalid src provided to image",
            projectName: "comet_ui"
        });
        var T = c.jsx("img", babelHelpers.extends({}, l, {
            alt: a != null ? a : "",
            "aria-hidden": S,
            "data-testid": void 0,
            ref: y
        }));
        return T
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)