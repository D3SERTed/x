__d("IGDSActivityTooltip.react", ["BaseTooltipTargetWrapper.react", "IGDSActivityTooltipImpl.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "isVisible", "onClick", "tooltip", "useFadeTransition"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useId,
        m = c.useRef;

    function p(t) {
        var n = t.children,
            o = t.isVisible,
            a = t.onClick,
            i = t.tooltip,
            l = t.useFadeTransition,
            s = l === void 0 ? !1 : l,
            c = babelHelpers.objectWithoutPropertiesLoose(t, e),
            p = m(null),
            _ = d();
        return u.jsxs(u.Fragment, {
            children: [u.jsx(r("BaseTooltipTargetWrapper.react"), {
                onHide: r("emptyFunction"),
                onShow: r("emptyFunction"),
                ref: p,
                tooltipIdentifier: _ || void 0,
                children: n
            }), u.jsx(r("IGDSActivityTooltipImpl.react"), babelHelpers.extends({}, c, {
                contentKey: null,
                contextRef: p,
                id: _ || void 0,
                isVisible: o,
                onClick: a,
                tooltip: i,
                useFadeTransition: s
            }))]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)