__d("WebBloksIGFullscreenNavbarButton", ["fbt", "IGDSChevronIcon.react", "IGDSIconButton.react", "IGDSXPanoOutlineIcon.react", "WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksErrors", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useCallback;

    function d(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            a = t.getExpression("on_click"),
            i = o("WebBloksBooleanUtils").isFalse(t.get("enabled")),
            l = c(function() {
                i || a != null && n.executeCatch(t, a, [])
            }, [n, i, t, a]),
            d = t.get("icon"),
            m;
        switch (d) {
            case "back":
                m = u.jsx(r("IGDSChevronIcon.react"), {
                    alt: s._( /*BTDS*/ "Back"),
                    direction: "back"
                });
                break;
            case "close":
                m = u.jsx(r("IGDSXPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Close")
                });
                break;
            default:
                throw new(o("WebBloksErrors")).WebBloksError("Unsupported icon type %s used in bk.data.screen.navbar.ig.Button", d)
        }
        return u.jsx(r("IGDSIconButton.react"), {
            isDisabled: i,
            onClick: l,
            children: m
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)