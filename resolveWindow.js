__d("resolveWindow", [], function(e, t, n, r, o, a) {
    function e(e) {
        if (e == null) return null;
        var t = window;
        e = e.split(".");
        try {
            for (var n = 0; n < e.length; n++) {
                var r = e[n],
                    o = /^frames\[[\'\"]?([a-zA-Z0-9\-_]+)[\'\"]?\]$/.exec(r);
                if (o) t = t.frames[o[1]];
                else if (r === "opener" || r === "parent" || r === "top") t = t[r];
                else return null
            }
        } catch (e) {
            return null
        }
        return t
    }
    a.default = e
}, 66)