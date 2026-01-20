__d("XMDSText.react", ["BaseHeading.react", "BaseText.react", "CDSTextConfig", "JSResourceForInteraction", "XMDSTextStyleContext.react", "react", "xplatToDOMRef"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("JSResourceForInteraction")("XMDSTooltipImpl.react").__setRef("XMDSText.react"),
        c = o("BaseText.react").createBaseTextComponent(r("CDSTextConfig"), u);

    function d(e) {
        var t = e.asBox,
            n = t === void 0 ? !1 : t,
            a = e.children,
            i = e.color,
            l = i === void 0 ? "primaryText" : i,
            u = e.id,
            d = e.isPrimaryHeading,
            m = d === void 0 ? !1 : d,
            p = e.isSemanticHeading,
            _ = p === void 0 ? !1 : p,
            f = e.maxLines,
            g = e.ref,
            h = e.testid,
            y = e.textAlign,
            C = y === void 0 ? "start" : y,
            b = e.textStyle,
            v = b === void 0 ? "body" : b,
            S = e.truncationTooltip,
            R = e.xstyle,
            L = s.jsx(c, {
                alignment: C,
                colorName: l,
                elementType: n ? "div" : "span",
                id: u,
                lines: f,
                ref: o("xplatToDOMRef").xplatToDOMRef(g),
                styleName: v,
                testid: void 0,
                truncationTooltip: S,
                xstyle: R,
                children: s.jsx(r("XMDSTextStyleContext.react").Provider, {
                    value: v,
                    children: a
                })
            });
        return _ || m ? s.jsx(r("BaseHeading.react"), {
            isPrimaryHeading: m,
            children: L
        }) : L
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)