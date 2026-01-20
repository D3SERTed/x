__d("CometBackOnEsc.react", ["fbt", "CometKeys", "react", "useCometRouterDispatcher", "useLayerKeyCommands"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = u.useCallback,
        d = u.useMemo;

    function m(e) {
        var t = e.closeOnEsc,
            n = t === void 0 ? !1 : t,
            o = r("useCometRouterDispatcher")(),
            a = c(function() {
                o && o.goBack()
            }, [o]),
            i = c(function() {
                o && o.popPushView()
            }, [o]),
            l = d(function() {
                return [{
                    command: {
                        key: r("CometKeys").ESCAPE
                    },
                    description: n ? s._( /*BTDS*/ "Close") : s._( /*BTDS*/ "Back to previous page"),
                    handler: n ? i : a
                }]
            }, [a, i, n]);
        return r("useLayerKeyCommands")(l), null
    }
    l.default = m
}), 226)