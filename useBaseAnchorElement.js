__d("useBaseAnchorElement", ["react", "useAnchorVisibilityObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useId,
        u = {
            anchorName: function(t) {
                return [{
                    anchorName: t != null ? "x14xdw8m" : t,
                    $$css: !0
                }, {
                    "--x-anchorName": t != null ? t : void 0
                }]
            }
        };

    function c() {
        var e = "--" + s(),
            t = r("useAnchorVisibilityObserver")(),
            n = t[0],
            o = t[1],
            a = o ? e : null;
        return [a, a != null && u.anchorName(a), n]
    }
    l.default = c
}), 98)