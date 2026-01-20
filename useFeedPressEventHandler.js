__d("useFeedPressEventHandler", ["ExecutionEnvironment", "FBLogger", "cr:11054", "cr:2866", "emptyFunction", "getErrorSafe", "react", "useStoryClickEventLogger", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = (c || (c = o("react"))).useCallback;

    function m() {
        return r("emptyFunction")
    }
    var p = (e = n("cr:11054")) != null ? e : m;

    function _() {
        return function(e, t) {}
    }
    var f = (s = n("cr:2866")) != null ? s : _;

    function g(e, t) {
        var n = r("useStoryClickEventLogger")(),
            o = p(),
            a = f();
        return d(function(i) {
            try {
                o(i)
            } catch (e) {
                var l = r("getErrorSafe")(e);
                r("FBLogger")("voyage").catching(l).mustfix("Voyage press logger threw")
            }
            e && e(i);
            var s = i.buttons,
                u = i.timeStamp,
                c = i.type;
            if (c === "click" || c === "press" || c === "contextmenu" || c === "pressstart" && s === 4) {
                var d = c === "contextmenu" ? 2 : s === 4 ? 1 : 0,
                    m = r("uuidv4")();
                n(u, d, t, m), a()
            }
        }, [e, n, t, o, a])
    }

    function h(e, t) {
        return r("emptyFunction")
    }
    var y = (u || (u = r("ExecutionEnvironment"))).canUseDOM ? g : h,
        C = y;
    l.default = C
}), 98)