__d("sdk.Canvas.Environment", ["sdk.RPC"], function(e, t, n, r, o, a, i) {
    function e(e) {
        n("sdk.RPC").remote.getPageInfo(function(t) {
            e(t.result)
        })
    }

    function t(e, t) {
        n("sdk.RPC").remote.scrollTo({
            x: e || 0,
            y: t || 0
        })
    }
    n("sdk.RPC").stub("getPageInfo"), n("sdk.RPC").stub("scrollTo"), r = {
        getPageInfo: e,
        scrollTo: t
    }, o = r, i.default = o
}, 98)