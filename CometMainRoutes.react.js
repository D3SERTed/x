__d("CometMainRoutes.react", ["CometContentWrapperContext", "CometHeroInteractionWithDiv.react", "CometLayerKeyCommandWrapper.react", "CometPageContent.react", "CometRouterMaintainedRoutesStateContext", "FBLogger", "HiddenSubtreeContextProvider.react", "getCometEntityKey", "react", "useCometRouterMainTabKey", "useCometRouterState", "useCometScrollAnchor"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useEffect;

    function m(e) {
        var t = e.mainRoute,
            n = e.routerState,
            o = t,
            a = n;
        return a == null && o != null && (a = {
            main: o,
            routeKey: "maintained"
        }), a ? s.jsx(r("CometPageContent.react"), {
            routerState: a
        }) : null
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        return e
    }

    function _(e) {
        if (e.tabKey != null) return e.tabKey;
        var t = r("getCometEntityKey")(e);
        return t != null && t.entity_type != null ? t.entity_id != null ? t.entity_type + "||" + t.entity_id : t.entity_type : "__main_tab"
    }

    function f(e) {
        var t, n = e.contentRefProvider,
            a = e.contentStyleProvider,
            i = e.contentXStyleProvider,
            l = r("useCometRouterState")(),
            u = c(r("CometContentWrapperContext")),
            f = u.mainRoutesWrapper,
            g = f != null ? f : p;
        if (l == null) throw r("FBLogger")("comet_infra").mustfixThrow("Attempting to render main routes without a router state (provided by the CometRouterStateProvider/CometRouterStateContext).");
        var h = c(r("CometRouterMaintainedRoutesStateContext")),
            y = r("useCometRouterMainTabKey")();
        d(function() {
            y != null && h[y] != null && r("FBLogger")("comet_infra").mustfix("Tabkey duplication between main and maintained")
        }, [y, h]);
        var C = babelHelpers.extends({}, h, (t = {}, t[y] = l.main, t)),
            b = Object.keys(C);
        return s.jsx(s.Fragment, {
            children: g(b.map(function(e) {
                var t = C[e];
                if (t == null) return null;
                var u = e === y,
                    c = t.navigationInteractionID,
                    d = t.route.tracePolicy,
                    p = _(t.route);
                return s.jsx(r("HiddenSubtreeContextProvider.react"), {
                    isBackgrounded: !u,
                    isHidden: !u,
                    children: s.jsx(r("CometHeroInteractionWithDiv.react"), {
                        hidden: !u,
                        htmlAttributes: {
                            style: a == null ? void 0 : a({
                                isHidden: !u,
                                routeInfo: t
                            })
                        },
                        interactionDesc: c != null ? d : null,
                        interactionUUID: c,
                        pageletName: "page",
                        ref: n == null ? void 0 : n({
                            isHidden: !u,
                            routeInfo: t
                        }),
                        xstyle: i({
                            isHidden: !u,
                            routeInfo: t
                        }),
                        children: s.jsx(r("CometLayerKeyCommandWrapper.react"), {
                            debugName: "tab layer for: " + e,
                            children: s.jsx(o("useCometScrollAnchor").CometScrollFixerRoot, {
                                children: u ? s.jsx(m, {
                                    routerState: u ? l : null
                                }) : s.jsx(m, {
                                    mainRoute: t
                                })
                            })
                        })
                    })
                }, p)
            }).filter(Boolean))
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)