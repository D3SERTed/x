__d("useFoldingAddressBar", ["WebBloksConstants", "WebBloksEnvironmentContext", "WebBloksModel", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = (e || (e = o("react"))).useMemo,
        u = "bk.data.contrib.screen.wrapper.Web";

    function c(e) {
        for (var t of e)
            if (o("WebBloksModel").isWebBloksModel(t) && t.styleId === u) {
                var n = t.get("enable_folding_address_bar");
                return n === !0 || n === 1
            } return !1
    }

    function d(e) {
        var t;
        if (e.length === 0) return null;
        var n = e[0];
        if (n.value.state !== "ready") return null;
        var r = (t = n.treeManager) == null ? void 0 : t.unboundModel;
        if (r == null || r.styleId !== o("WebBloksConstants").BK_SCREEN_WRAPPER && r.styleId !== o("WebBloksConstants").BK_SCREEN_WRAPPER_LEGACY) return null;
        var a = r.get("contribs");
        return a == null || !Array.isArray(a) ? null : a
    }

    function m(e) {
        var t = o("WebBloksEnvironmentContext").useWebBloksEnvironment(),
            n = s(function() {
                if (!t.allowFoldingAddressBar) return !1;
                var n = d(e);
                return n == null ? !1 : c(n)
            }, [t.allowFoldingAddressBar, e]);
        return n
    }
    l.default = m
}), 98)