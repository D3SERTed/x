__d("sdk.Canvas.Navigation", ["sdk.RPC"], function(e, t, n, r, o, a) {
    function e(e) {
        t("sdk.RPC").local.navigate = function(t) {
            e({
                path: t
            })
        }, t("sdk.RPC").remote.setNavigationEnabled(!0)
    }
    t("sdk.RPC").stub("setNavigationEnabled"), n = {
        setUrlHandler: e
    }, r = n, a.default = r
}, 66)