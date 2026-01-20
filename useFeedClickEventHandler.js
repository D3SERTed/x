__d("useFeedClickEventHandler", ["react", "useStoryClickEventLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e, t) {
        var n = r("useStoryClickEventLogger")();
        return s(function(r) {
            e && e(r);
            var o = r.type;
            if (o === "click" || o === "contextmenu" || o === "mousedown" && typeof r.button == "number" && (r.button === 1 || r.button === 2) || o === "keydown" && (r.key === "Enter" || r.key === " ")) {
                var a = typeof r.button == "number" ? r.button : 0;
                n(r.timeStamp, a, t)
            }
        }, [e, n, t])
    }
    l.default = u
}), 98)