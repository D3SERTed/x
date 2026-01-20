__d("PolarisLoggedInFBUserProvider.react", ["FBLogger", "PolarisCrossSiteFetch", "PolarisLoggedInFBUserContext", "PolarisSiteData", "asyncToGeneratorRuntime", "getErrorSafe", "promiseDone", "react", "react-compiler-runtime", "refine"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useMemo,
        m = u.useState,
        p = o("refine").coercion(o("refine").object({
            fbid: o("refine").nullable(o("refine").string()),
            profile_name: o("refine").nullable(o("refine").string()),
            profile_pic_url: o("refine").nullable(o("refine").string())
        }));

    function _() {
        return f.apply(this, arguments)
    }

    function f() {
        return f = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            try {
                var e = r("PolarisSiteData").cross_site_request_url;
                if (e == null) return null;
                var t = yield o("PolarisCrossSiteFetch").fetchCrossSite(e);
                return t == null ? null : p(t)
            } catch (e) {
                var n = r("getErrorSafe")(e);
                r("FBLogger")("instagram_web").catching(n).warn("Error fetching logged in FB info")
            }
            return null
        }), f.apply(this, arguments)
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.children,
            a = m(null),
            i = a[0],
            l = a[1],
            u, d;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = function() {
            r("promiseDone")(_().then(function(e) {
                l(e)
            }))
        }, d = [], t[0] = u, t[1] = d) : (u = t[0], d = t[1]), c(u, d);
        var p;
        t[2] !== i ? (p = {
            setUser: l,
            user: i
        }, t[2] = i, t[3] = p) : p = t[3];
        var f = p,
            g;
        return t[4] !== n || t[5] !== f ? (g = s.jsx(r("PolarisLoggedInFBUserContext").Provider, {
            value: f,
            children: n
        }), t[4] = n, t[5] = f, t[6] = g) : g = t[6], g
    }
    l.default = g
}), 98)