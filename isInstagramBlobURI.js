__d("isInstagramBlobURI", ["URI", "isInstagramURI"], (function(t, n, r, o, a, i, l) {
    var e;

    function s(t) {
        if (t.includes("blob:")) {
            var n = t.replace("blob:", ""),
                o = (e || (e = r("URI"))).tryParseURI(n);
            return o != null && r("isInstagramURI")(o)
        }
        return !1
    }
    l.default = s
}), 98)