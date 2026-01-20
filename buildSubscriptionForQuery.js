__d("buildSubscriptionForQuery", ["FBLogger", "relay-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r, a, i) {
        i === void 0 && (i = {});
        var l = o("relay-runtime").getRequest(r),
            s = o("relay-runtime").createOperationDescriptor(l, i),
            u = e.lookup(s.fragment);
        a(u.data, t, n), e.subscribe(u, function(e) {
            a(e.data, t, n)
        })
    }

    function s(e, t, n, a, i, l, s) {
        s === void 0 && (s = {});
        var u = o("relay-runtime").getRequest(a),
            c = o("relay-runtime").createOperationDescriptor(u, s),
            d = e.lookup(c.fragment),
            m = o("relay-runtime").getFragment(i),
            p = o("relay-runtime").getSingularSelector(m, d.data);
        if (p == null) {
            r("FBLogger")("ig_web").warn("Something went wrong building singularSelector - unable to sync relay feed with redux");
            return
        }
        var _ = e.lookup(p);
        l(_.data, t, n), e.subscribe(_, function(e) {
            l(e.data, t, n)
        })
    }
    l.buildSubscriptionForQuery = e, l.buildSubscriptionForFragment = s
}), 98)