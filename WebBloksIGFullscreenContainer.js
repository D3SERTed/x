__d("WebBloksIGFullscreenContainer", ["WebBloksComponentContext", "WebBloksIGNavbarBase", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.containerConfig,
            a = o("WebBloksComponentContext").useWebBloksContext(),
            i = a.renderNode,
            l = n.navbar,
            u = l != null ? i(l) : s.jsx(r("WebBloksIGNavbarBase"), {
                title: null
            });
        return s.jsxs("div", {
            "data-bloks-name": "bk.data.screen.containerconfig.fullscreen.Ig",
            children: [u, t]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)