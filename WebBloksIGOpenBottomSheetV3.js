__d("WebBloksIGOpenBottomSheetV3", ["IGDSBox.react", "PolarisIGCoreSheetOrModal", "WebBloksScreen", "react", "webBloksPerformanceUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t, n, a, i, l) {
        var u = t.get("app_id"),
            c = t.get("navbar_data"),
            d = t.get("loading_screen"),
            m = t.get("ttrc_marker_id"),
            p = {
                initialTreeResources: e.bloksContext.treeManager.initialTreeResources,
                isModal: !0,
                loadingNavbar: c,
                loadingScreen: d,
                outerScreenComponent: function(n) {
                    return s.jsx(o("PolarisIGCoreSheetOrModal").IGCoreSheetOrModal, {
                        onClose: function() {
                            return e.objectSet.navigationManager.pop()
                        },
                        children: s.jsx(r("IGDSBox.react"), {
                            direction: "row",
                            display: "flex",
                            height: "100%",
                            position: "relative",
                            children: n
                        })
                    })
                }
            };
        o("webBloksPerformanceUtils").addWebBloksPerformanceMark("--web-bloks-ttrc-start", {
            detail: {
                appId: u,
                markerId: m
            }
        });
        var _ = o("WebBloksScreen").WebBloksScreen.fromAppId(e.objectSet, u, n, p);
        e.objectSet.navigationManager.push(_)
    }
    l.default = u
}), 98)