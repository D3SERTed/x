__d("IGWebBloksApp", ["IGDSBox.react", "IGDSSpinner.react", "IGWebBloksAppLoader", "IGWebBloksEntryPoint.react", "IGWebBloksEnvironment", "IGWebBloksEnvironmentComponentsStatic", "WebBloksUtils", "cr:7175", "polarisDeveloperSettings", "react", "usePolarisShowToast"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useMemo;

    function m(e) {
        var t = e.actionOverrides,
            a = e.allowScreenOverflow,
            i = e.appId,
            l = e.disableHistoryStack,
            u = e.embedded,
            m = u === void 0 ? !0 : u,
            p = e.enableCometRouter,
            _ = e.externalVariables,
            f = e.fragmentProp,
            g = e.loadingFallback,
            h = e.params,
            y = h === void 0 ? o("WebBloksUtils").EMPTY_OBJECT : h,
            C = e.payload,
            b = d(function() {
                return new(o("IGWebBloksAppLoader")).IGWebBloksAppLoader
            }, []),
            v = i != null ? {
                appId: i,
                params: y
            } : void 0,
            S = r("usePolarisShowToast")(),
            R = c(function(e) {
                return function(t, n) {
                    S({
                        text: n,
                        toastType: e
                    })
                }
            }, [S]),
            L = d(function() {
                return babelHelpers.extends({}, t, {
                    "bk.action.io.Toast": R("DEFAULT_TOAST"),
                    "ig.action.navigation.IGToast": R("MINI_TOAST")
                })
            }, [R, t]),
            E = g != null ? g : s.jsx(r("IGDSBox.react"), {
                height: "100%",
                position: "relative",
                width: "100%",
                children: s.jsx(r("IGDSSpinner.react"), {
                    position: "absolute"
                })
            }),
            k = o("IGWebBloksEnvironment").useIGBloksEnvironment({
                actions: L,
                allowScreenOverflow: a,
                appLoader: b,
                components: o("IGWebBloksEnvironmentComponentsStatic").COMPONENTS,
                disableHistoryStack: l,
                embedded: m,
                enableCometRouter: p,
                loadingFallback: E
            }),
            I = s.jsx(r("IGWebBloksEntryPoint.react"), {
                environment: k,
                externalVariables: _,
                initialFetchParams: v,
                payload: C
            });
        return n("cr:7175") && o("polarisDeveloperSettings").getWebBloksDebugOverlayEnabled() && (I = s.jsxs("div", {
            className: "xjp7ctv x1n2onr6",
            children: [I, s.jsx(n("cr:7175"), {
                appId: i
            })]
        })), I
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)