__d("WebBloksIGBottomSheetNavbar", ["WebBloksBooleanUtils", "WebBloksIGNavbarBase", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.getValues(),
            a = n.hide_navbar,
            i = n.title;
        return o("WebBloksBooleanUtils").isTrue(a) ? null : s.jsx(r("WebBloksIGNavbarBase"), {
            "data-bloks-name": t.styleId,
            title: i
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)