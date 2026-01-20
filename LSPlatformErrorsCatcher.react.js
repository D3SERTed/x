__d("LSPlatformErrorsCatcher.react", ["MetaConfig", "cr:7070", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState;

    function m(e) {
        var t, o = e.children,
            a = e.fallback,
            i = d(null),
            l = i[0],
            s = i[1];
        c(function() {
            var e = n("cr:7070") && n("cr:7070").subscribe(function(e) {
                s(e)
            });
            return function() {
                e && e()
            }
        }, []);
        var u = (t = n("cr:7070") == null ? void 0 : n("cr:7070").lastError()) != null ? t : l;
        return r("MetaConfig")._("66") && u != null && a != null ? a(u) : o
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)