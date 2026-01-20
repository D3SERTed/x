__d("CometImageFromIXValue.react", ["BaseImage.react", "CometSSRBackgroundImageUtils", "CometVisualCompletionAttributes", "RecoverableViolationWithComponentStack.react", "coerceImageishSprited", "coerceImageishURL", "react", "stylex", "testID", "xplatToDOMRef"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t) {
        var n = t.alt,
            a = n === void 0 ? "" : n,
            i = t.isDecorative,
            l = t.objectFit,
            s = t.ref,
            c = t.source,
            d = t.testid,
            m = t.xstyle;
        o("CometSSRBackgroundImageUtils").processSpritedImagesForSSRPreload(c);
        var p = r("coerceImageishSprited")(c);
        if (p != null) {
            var _ = (e || (e = r("stylex")))(m);
            return u.jsx("i", babelHelpers.extends({}, r("CometVisualCompletionAttributes").CSS_IMG, r("testID")(d), {
                "aria-hidden": i,
                "aria-label": a === "" ? null : String(a),
                className: p.type === "css" ? _ !== "" ? p.className + " " + _ : p.className : _,
                ref: s,
                role: a === "" ? null : "img",
                style: p.type === "cssless" ? p.style : void 0
            }))
        }
        var f = r("coerceImageishURL")(c);
        if (f != null) {
            var g = f.height,
                h = f.uri,
                y = f.width;
            return u.jsx(r("BaseImage.react"), {
                alt: a,
                draggable: !1,
                height: l === "cover" ? "100%" : g,
                isDecorative: i,
                objectFit: l,
                ref: o("xplatToDOMRef").xplatToDOMRef(s),
                src: h,
                testid: void 0,
                width: l === "cover" ? "100%" : y,
                xstyle: m
            })
        }
        return u.jsx(r("RecoverableViolationWithComponentStack.react"), {
            errorMessage: "asset provided to CometImageFromIXValue cannot be transformed by Haste",
            projectName: "comet_ui"
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)