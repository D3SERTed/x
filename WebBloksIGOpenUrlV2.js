__d("WebBloksIGOpenUrlV2", ["PolarisNavigationUtils", "URI", "WebBloksBooleanUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n, a) {
        var i = new(e || (e = r("URI")))(n).getQualifiedURI(),
            l = a == null ? void 0 : a.get("url_params");
        l != null && i.addQueryData(l), o("WebBloksBooleanUtils").isTrue(a == null ? void 0 : a.get("open_in_new_tab")) ? o("PolarisNavigationUtils").openURLWithFullPageReload(i.toString(), {
            openInNewTab: !0
        }) : o("PolarisNavigationUtils").openURL(i.toString())
    }
    l.default = s
}), 98)