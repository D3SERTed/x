__d("isPolarisAdLink", ["URI"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "www.facebook.com",
        u = /www\.[\w\-]+\.(od|(sandcastle|twshared)(\w+\.)+\w+)?\.?facebook\.com/,
        c = "/ads/ig_redirect/";

    function d(t) {
        var n = new(e || (e = r("URI")))(t),
            o = n.getDomain();
        return n.getPath() !== c ? !1 : o === s ? !0 : n.getDomain().match(u) != null
    }
    l.default = d
}), 98)