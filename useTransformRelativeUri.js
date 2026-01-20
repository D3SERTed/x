__d("useTransformRelativeUri", ["BaseLinkUriBaseContext", "ConstUriUtils", "isRelativeURL", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useMemo;

    function d(e, t) {
        if (r("isRelativeURL")(t)) {
            var n = o("ConstUriUtils").getUri(t);
            if (n != null) {
                var a, i = (a = e.addQueryParams(n.getQueryParams())) == null || (a = a.setPath(n.getPath())) == null || (a = a.setFragment(n.getFragment())) == null ? void 0 : a.toString();
                if (i != null) return i
            }
        }
        return t
    }

    function m(e) {
        var t = u(r("BaseLinkUriBaseContext"));
        return c(function() {
            return t == null || e == null ? e : d(t, e)
        }, [t, e])
    }
    l.default = m
}), 98)