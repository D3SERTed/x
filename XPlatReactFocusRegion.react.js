__d("XPlatReactFocusRegion.react", ["FocusRegion.react", "focusScopeQueries", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.autoFocusQuery,
            n = e.autoRestoreFocus,
            r = e.children,
            a = e.containFocusQuery,
            i = e.id,
            l = e.recoverFocusQuery;
        return s.jsx(o("FocusRegion.react").FocusRegion, {
            autoFocusQuery: t != null ? t : o("focusScopeQueries").headerOrTabbableScopeQuery,
            autoRestoreFocus: n,
            containFocusQuery: a,
            id: i,
            recoverFocusQuery: l,
            children: r
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)