__d("CometFocusGroup.react", ["CometCompositeFocusIndicator.react", "CometFocusGroupContext", "FocusGroup.react", "focusScopeQueries", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "hideArrowSignifiers", "role"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = o("FocusGroup.react").createFocusGroup(o("focusScopeQueries").tabbableScopeQuery),
        m = d[0],
        p = d[1];

    function _(t) {
        var n = t.children,
            o = t.hideArrowSignifiers,
            a = t.role,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = c(function() {
                return {
                    FocusContainer: m,
                    FocusItem: p
                }
            }, []),
            s = c(function() {
                return {
                    hideArrowSignifiers: o === !0,
                    horizontal: t.orientation !== "vertical",
                    role: a,
                    vertical: t.orientation !== "horizontal"
                }
            }, [o, t.orientation, a]);
        return u.jsx(r("CometCompositeFocusIndicator.react"), {
            compositeInfo: s,
            children: function(t) {
                return u.jsx(r("CometFocusGroupContext").Provider, {
                    value: l,
                    children: u.jsx(m, babelHelpers.extends({}, i, {
                        children: n(t)
                    }))
                })
            }
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)