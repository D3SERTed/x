__d("PolarisQueryBaseHooks.react", ["react", "react-compiler-runtime", "usePolarisQueryStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e, t, n) {
        var a = o("react-compiler-runtime").c(9),
            i = r("usePolarisQueryStore")(),
            l;
        if (a[0] !== t || a[1] !== n || a[2] !== e || a[3] !== i ? (n === "GET" ? l = i.addGetSetup(e, t) : l = i.addPostSetup(e, t), a[0] = t, a[1] = n, a[2] = e, a[3] = i, a[4] = l) : l = a[4], l.status === "LOADING") throw l.promise;
        if (l.status === "ERROR") throw l.error;
        var u;
        a[5] !== l.cleanup ? (u = function() {
            return l.cleanup
        }, a[5] = l.cleanup, a[6] = u) : u = a[6];
        var c;
        a[7] !== l.cleanup ? (c = [l.cleanup], a[7] = l.cleanup, a[8] = c) : c = a[8], s(u, c)
    }

    function c(e, t) {
        var n = o("react-compiler-runtime").c(6),
            a = r("usePolarisQueryStore")(),
            i;
        if (t === "GET") {
            var l;
            n[0] !== e || n[1] !== a ? (l = a.getGetResponse(e), n[0] = e, n[1] = a, n[2] = l) : l = n[2], i = l
        } else {
            var s;
            n[3] !== e || n[4] !== a ? (s = a.getPostResponse(e), n[3] = e, n[4] = a, n[5] = s) : s = n[5], i = s
        }
        if (i.status === "LOADING") throw i.promise;
        if (i.status === "ERROR") throw i.error;
        return i.response
    }
    l.usePolarisAnyQuerySetup = u, l.usePolarisAnyQueryResponse = c
}), 98)