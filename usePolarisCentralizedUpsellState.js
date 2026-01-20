__d("usePolarisCentralizedUpsellState", ["CometRelay", "react", "react-compiler-runtime", "usePolarisCentralizedUpsellStateQuery.graphql", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s || (s = o("react"))).useCallback;

    function c() {
        var e = o("react-compiler-runtime").c(1),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = ["postPage", "profilePage", "profileCardPage", "reelsTab"], e[0] = t) : t = e[0];
        var n = t;
        return n
    }

    function d() {
        var t, a = o("react-compiler-runtime").c(10),
            i = o("CometRelay").useRelayEnvironment(),
            l, s;
        a[0] === Symbol.for("react.memo_cache_sentinel") ? (l = e !== void 0 ? e : e = n("usePolarisCentralizedUpsellStateQuery.graphql"), s = {}, a[0] = l, a[1] = s) : (l = a[0], s = a[1]);
        var u = o("CometRelay").useClientQuery(l, s),
            d;
        a[2] !== i ? (d = function(t) {
            o("CometRelay").commitLocalUpdate(i, function(e) {
                t != null && e.getRoot().getOrCreateLinkedRecord("xdt_viewer", "XDTViewer").getOrCreateLinkedRecord("logged_out_upsell", "PolarisCentralizedUpsell").setValue(t, "last_viewed_owner")
            })
        }, a[2] = i, a[3] = d) : d = a[3];
        var m = d,
            p = c(),
            _ = p.includes(r("usePolarisPageID")()),
            f = u == null || (t = u.xdt_viewer) == null || (t = t.logged_out_upsell) == null ? void 0 : t.last_viewed_owner,
            g;
        a[4] !== _ || a[5] !== f ? (g = {
            isProfileOrPostPage: _,
            lastViewedOwnerID: f
        }, a[4] = _, a[5] = f, a[6] = g) : g = a[6];
        var h;
        return a[7] !== g || a[8] !== m ? (h = [g, m], a[7] = g, a[8] = m, a[9] = h) : h = a[9], h
    }
    l.default = d
}), 98)