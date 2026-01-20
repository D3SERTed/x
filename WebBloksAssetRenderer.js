__d("WebBloksAssetRenderer", ["CometVisualCompletionAttributes", "URI", "WebBloksStyle", "coerceImageishSprited", "coerceImageishURL", "getImageSourceURLFromImageish", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["src", "style"],
        u, c, d = c || (c = o("react"));

    function m(e) {
        return e instanceof(u || (u = r("URI"))) ? e.toString() : e
    }

    function p(t) {
        var n = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = o("WebBloksStyle").classNames(a.className, "img"),
            l = m(a.src);
        if (l == null) return d.jsx("img", babelHelpers.extends({}, a, {
            className: i
        }));
        var u = r("coerceImageishSprited")(l),
            c = u && a.alt != null && String(a.alt) !== "" ? d.jsx("u", {
                children: a.alt
            }) : null;
        if (typeof l == "string") return d.jsx("img", babelHelpers.extends({}, a, {
            className: i,
            src: l,
            children: c
        }));
        if (u) {
            var p = a.src,
                _ = a.style,
                f = babelHelpers.objectWithoutPropertiesLoose(a, s);
            return d.jsx("i", babelHelpers.extends({}, f, r("CometVisualCompletionAttributes").CSS_IMG, {
                className: o("WebBloksStyle").classNames(i, u.type === "css" ? u.className : void 0),
                ref: n,
                style: u.type === "cssless" ? babelHelpers.extends({}, _, u.style) : _,
                children: c
            }))
        }
        var g = r("getImageSourceURLFromImageish")(l),
            h = r("coerceImageishURL")(l);
        return a.width === void 0 && a.height === void 0 && h ? d.jsx("img", babelHelpers.extends({}, a, {
            className: i,
            height: h.height,
            src: g,
            ref: n,
            width: h.width,
            children: c
        })) : d.jsx("img", babelHelpers.extends({}, a, {
            className: i,
            ref: n,
            src: g,
            children: c
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)