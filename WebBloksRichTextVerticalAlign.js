__d("WebBloksRichTextVerticalAlign", ["WebBloksTextStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t = e.children,
            n = e.dimensions,
            r = e.node,
            a = r.get("baseline_spacing"),
            i = r.get("cap_spacing"),
            l = u(function() {
                return o("WebBloksTextStyle").getVerticalSpacingStyles(n.lineHeight, n.textSizePx, {
                    baseline_spacing: a,
                    cap_spacing: i
                })
            }, [n, a, i]);
        return l.transform == null && l.paddingBottom === 0 && l.paddingTop === 0 ? t : s.jsx("div", {
            style: babelHelpers.extends({
                fontSize: n.textSizePx
            }, l),
            children: t
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)