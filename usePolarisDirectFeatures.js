__d("usePolarisDirectFeatures", ["fbt", "PolarisDirectStrings", "PolarisReactRedux.react", "qex", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "Messages");

    function u() {
        var t = o("react-compiler-runtime").c(3),
            n = o("PolarisReactRedux.react").useSelector(c),
            a = r("qex")._("3938"),
            i = a === !0 ? e : n ? o("PolarisDirectStrings").CHATS_TITLE : o("PolarisDirectStrings").INSTAGRAM_DIRECT_NAME,
            l;
        return t[0] !== n || t[1] !== i ? (l = {
            directTitle: i,
            hasMessagingRedesign: n,
            hasWebInteropCreation: n
        }, t[0] = n, t[1] = i, t[2] = l) : l = t[2], l
    }

    function c(e) {
        return e.direct.hasInteropUpgraded
    }
    l.default = u
}), 226)