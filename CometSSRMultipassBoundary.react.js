__d("CometSSRMultipassBoundary.react", ["CometBackupPlaceholder.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.fallback,
            o = n === void 0 ? null : n;
        return s.jsx(r("CometBackupPlaceholder.react"), {
            fallback: o,
            name: "ssr_boundary",
            children: s.jsx(s.Fragment, {
                children: t
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)