__d("IGDSTooltip.react", ["BaseTooltipTargetWrapper.react", "IGDSTooltipImpl.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "color", "isVisible", "onClick", "tooltip", "useFadeTransition"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useId,
        m = c.useRef;

    function p(t) {
        var n = t.children,
            o = t.color,
            a = t.isVisible,
            i = t.onClick,
            l = t.tooltip,
            s = t.useFadeTransition,
            c = s === void 0 ? !1 : s,
            p = babelHelpers.objectWithoutPropertiesLoose(t, e),
            _ = m(null),
            f = d();
        return u.jsxs(u.Fragment, {
            children: [u.jsx(r("BaseTooltipTargetWrapper.react"), {
                onHide: r("emptyFunction"),
                onShow: r("emptyFunction"),
                ref: _,
                tooltipIdentifier: f || void 0,
                children: n
            }), u.jsx(r("IGDSTooltipImpl.react"), babelHelpers.extends({}, p, {
                color: o,
                contentKey: null,
                contextRef: _,
                id: f || void 0,
                isVisible: a,
                onClick: i,
                tooltip: l,
                useFadeTransition: c
            }))]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)