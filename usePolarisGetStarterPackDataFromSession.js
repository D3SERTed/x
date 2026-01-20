__d("usePolarisGetStarterPackDataFromSession", ["react-compiler-runtime", "usePolarisSelector"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t = o("react-compiler-runtime").c(5),
            n = (e = r("usePolarisSelector"))(d),
            a = e(c),
            i = e(u),
            l = e(s);
        if (n != null && a != null && i != null && l != null) {
            var m;
            return t[0] !== a || t[1] !== i || t[2] !== n || t[3] !== l ? (m = {
                starterPackCreatorsProfilePicArray: a,
                starterPackCreatorsUserIds: i,
                starterPackName: n,
                starterPackShortcode: l
            }, t[0] = a, t[1] = i, t[2] = n, t[3] = l, t[4] = m) : m = t[4], m
        }
        return null
    }

    function s(e) {
        var t;
        return (t = e.starterPack) == null ? void 0 : t.starterPackShortcode
    }

    function u(e) {
        var t;
        return (t = e.starterPack) == null ? void 0 : t.starterPackCreatorsUserIds
    }

    function c(e) {
        var t;
        return (t = e.starterPack) == null ? void 0 : t.starterPackCreatorsProfilePicArray
    }

    function d(e) {
        var t;
        return (t = e.starterPack) == null ? void 0 : t.starterPackName
    }
    l.default = e
}), 98)