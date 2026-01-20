__d("WebBloksCDSBottomSheetWrapper", ["WebBloksCDSWrapperImpl.react", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.get("content"),
            a = t.get("header"),
            i = t.get("top_banner"),
            l = o("WebBloksComponentContext").useWebBloksContext(),
            u = l.renderNode,
            c = t.get("web_background_overlay_color");
        return s.jsx(r("WebBloksCDSWrapperImpl.react"), {
            backgroundOverlayColor: c,
            content: u(n),
            header: a != null ? u(a) : null,
            topBanner: i != null ? u(i) : null,
            shouldRenderGradient: !1
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)