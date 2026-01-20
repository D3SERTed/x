__d("WebBloksCDSModalContainer", ["WebBloksCDSBottomSheetContainer.react", "WebBloksCDSScreenModeContext.react", "WebBloksCDSWrapperImpl.react", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t, n = e.children,
            a = e.containerConfig,
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = i.bloksContext,
            u = i.renderNode,
            c = a.backgroundOverlayColor,
            d = a.navbar,
            m = (t = a.mode) != null ? t : "full_sheet",
            p = d != null ? u(d) : null,
            _ = ["half_sheet", "flexible_sheet", "auto_sheet", "full_sheet"].includes(m),
            f = s.jsx(r("WebBloksCDSWrapperImpl.react"), {
                backgroundOverlayColor: c,
                header: p,
                content: n,
                shouldRenderGradient: !1
            });
        return _ && (f = s.jsx(r("WebBloksCDSScreenModeContext.react").Provider, {
            value: m,
            children: s.jsx(r("WebBloksCDSBottomSheetContainer.react"), {
                context: l,
                children: f
            })
        })), f
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)