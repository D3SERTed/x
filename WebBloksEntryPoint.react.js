__d("WebBloksEntryPoint.react", ["WebBloksApp", "WebBloksEntryPointContainerContext", "WebBloksEnvironmentContext", "WebBloksMergeRefs", "WebBloksServerData", "WebBloksTheme", "WebBloksUtils", "WebBloksViewpointProvider", "react", "useWebBloksAnalytics"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useRef;

    function c(e) {
        var t = e.environment,
            n = e.externalObjectSet,
            a = e.externalVariables,
            i = e.initialFetchParams,
            l = e.payload,
            c = e.style,
            d = c === void 0 ? o("WebBloksApp").bloksRootStyles : c,
            m = e.theme;
        l && l.server_data != null && o("WebBloksServerData").handleWebBloksServerData(o("WebBloksUtils").cast(l.server_data));
        var p = i != null ? i : {},
            _ = p.appId,
            f = p.params,
            g = r("useWebBloksAnalytics")(t, _ != null ? _ : ""),
            h = u(null),
            y = r("WebBloksMergeRefs")(g, h),
            C = s.jsx(r("WebBloksViewpointProvider"), {
                children: s.jsx(o("WebBloksTheme").WebBloksThemeProvider, {
                    initialTheme: m,
                    children: s.jsx(o("WebBloksEnvironmentContext").WebBloksEnvironmentProvider, {
                        environment: t,
                        children: s.jsx(o("WebBloksEntryPointContainerContext").WebBloksEntryPointContainerContextProvider, {
                            value: h,
                            children: s.jsx(o("WebBloksApp").WebBloksApp, {
                                node: l,
                                appId: _,
                                params: f,
                                externalObjectSet: n,
                                externalVariables: a
                            })
                        })
                    })
                })
            });
        return s.jsx("div", {
            style: d,
            ref: y,
            children: C
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)