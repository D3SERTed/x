__d("BaseTooltipCarat.react", ["BaseTooltipAboveCarat.svg.react", "BaseTooltipBelowCarat.svg.react", "BaseTooltipEndCarat.svg.react", "BaseTooltipStartCarat.svg.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            caratContainer: {
                display: "x78zum5",
                $$css: !0
            }
        },
        c = function(t) {
            switch (t) {
                case "below":
                    return r("BaseTooltipBelowCarat.svg.react");
                case "above":
                    return r("BaseTooltipAboveCarat.svg.react");
                case "start":
                    return r("BaseTooltipStartCarat.svg.react");
                case "end":
                    return r("BaseTooltipEndCarat.svg.react");
                default:
                    return r("BaseTooltipBelowCarat.svg.react")
            }
        };

    function d(e) {
        var t = e.fillXStyle,
            n = e.position,
            r = e.shouldFadeIn,
            a = r === void 0 ? !1 : r,
            i = e.transitionInXStyle,
            l = e.transitionOutXStyle,
            d = c(n);
        return s.jsx(o("react-strict-dom").html.div, {
            style: [u.caratContainer, l, a && i],
            children: s.jsx(d, {
                fillXStyle: t
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)