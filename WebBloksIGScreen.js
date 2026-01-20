__d("WebBloksIGScreen", ["WebBloksComponentContext", "WebBloksEnvironmentContext", "WebBloksScreen", "WebBloksScreenHost", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t = e.node,
            n = t.get("app_id"),
            a = t.getSubNode("navbar"),
            i = t.getSubNode("initial_content"),
            l = o("WebBloksComponentContext").useWebBloksContext(),
            u = l.objectSet,
            m = l.renderNode,
            p = l.treeManager,
            _ = o("WebBloksEnvironmentContext").useWebBloksEnvironment(),
            f = _.loadingFallback,
            g = d(function() {
                return n != null ? o("WebBloksScreen").WebBloksScreen.fromAppId(u, n, p.treeResourcesState.parameters) : null
            }),
            h = g[0],
            y = d(function() {
                return (h == null ? void 0 : h.value.state) === "ready"
            }),
            C = y[0],
            b = y[1];
        return c(function() {
            function e(e) {
                b(e.state === "ready")
            }
            return h == null || h.stateChangeListener.on(e),
                function() {
                    return h == null ? void 0 : h.stateChangeListener.off(e)
                }
        }, void 0), s.jsxs("div", {
            className: "xvbhtw8 x5n08af x78zum5 xdt5ytf x5yr21d x11uqc5h",
            "data-bloks-name": t.styleId,
            children: [m(a), h != null && C ? s.jsx("div", {
                className: "x1iyjqo2 xs83m0k xw2csxc x1odjw0f",
                children: s.jsx(r("WebBloksScreenHost"), {
                    screen: h
                })
            }) : i ? s.jsx("div", {
                className: "x1iyjqo2 xs83m0k xw2csxc x1odjw0f",
                children: m(i)
            }) : f]
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)