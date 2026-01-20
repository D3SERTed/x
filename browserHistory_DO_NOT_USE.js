__d("browserHistory_DO_NOT_USE", ["ExecutionEnvironment", "FBLogger", "InstagramQueryParamsHelper", "PolarisNavigationUtils", "QueryParamHelpers", "URI", "getErrorSafe", "polarisIsLoginRedirectLoop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = {
        POP: "POP",
        PUSH: "PUSH",
        REPLACE: "REPLACE"
    };

    function c(e) {
        return e.location.pathname
    }

    function d(e) {
        var t = e.location.search || "";
        return o("InstagramQueryParamsHelper").getQueryParams(t)
    }

    function m(e) {
        return c(e) + e.location.search
    }

    function p(e, t) {
        var n = d(t);
        Object.keys(n).forEach(function(e) {
            o("QueryParamHelpers").PERSIST_PARAMS.indexOf(e) === -1 && delete n[e]
        });
        var r = e.split("?"),
            a = r[0],
            i = r[1];
        return i && i.split("&").forEach(function(e) {
            var t = e.split("="),
                r = t[0],
                o = t[1];
            n[r] = o
        }), Object.keys(n).length ? a + "?" + Object.keys(n).map(function(e) {
            return e + "=" + n[e]
        }).join("&") : a
    }

    function _(e, t) {
        var n = typeof t == "string" ? t : g(t);
        if (!r("polarisIsLoginRedirectLoop")(n)) {
            var o = p(n, y);
            try {
                e(o)
            } catch (e) {
                r("FBLogger")("ig_web").catching(r("getErrorSafe")(e))
            }
        }
    }

    function f(e) {
        r("polarisIsLoginRedirectLoop")(e) || o("PolarisNavigationUtils").openURLWithFullPageReload(e)
    }

    function g(t) {
        var n, o, a = new(e || (e = r("URI"))),
            i = ((n = t.hash) != null ? n : "").startsWith("#") ? t.hash.slice(1) : "",
            l = ((o = t.search) != null ? o : "").startsWith("?") ? t.search.slice(1) : "";
        return a.setPath(t.pathname), a.setFragment(i), a.setQueryString(l), a.toString()
    }
    var h = new Set,
        y = {
            action: "POP",
            go: function(t) {
                window.history.go(t)
            },
            goBack: function() {
                var e;
                (e = C) == null || e.goBack()
            },
            length: (s || (s = r("ExecutionEnvironment"))).canUseDOM ? window.history.length : 0,
            listen: function(t) {
                return h.add(t),
                    function() {
                        h.delete(t)
                    }
            },
            location: {
                hash: window.location.hash,
                key: "initial",
                pathname: window.location.pathname,
                search: window.location.search
            },
            push: function(t, n) {
                var e = typeof t == "string" ? t : g(t);
                if (e.startsWith("/") || r("FBLogger")("ig_web", "browserHistory").mustfix("non-relative path passed to browserHistory.push %s", e), !r("polarisIsLoginRedirectLoop")(e)) {
                    var o = p(e, y);
                    try {
                        var a;
                        (a = C) == null || a.withContext({
                            url: window.location.pathname
                        }).go(o, {
                            passthroughProps: n
                        })
                    } catch (e) {
                        r("FBLogger")("ig_web").catching(r("getErrorSafe")(e))
                    }
                }
            },
            replace: function(t, n) {
                _(function(e) {
                    var t;
                    (t = C) == null || t.go(e, {
                        passthroughProps: n,
                        replace: !0
                    })
                }, t)
            },
            replaceWithCurrentRouterState: function(t, n) {
                _(function(e) {
                    var t, r = babelHelpers.extends({}, b, {
                        url: e
                    });
                    (t = C) == null || t.goTo(r, {
                        passthroughProps: n,
                        replace: !0,
                        target: "self"
                    })
                }, t)
            }
        },
        C, b;

    function v(e) {
        C = e
    }

    function S() {
        return C
    }

    function R(e) {
        b = e.main.route
    }

    function L(e, t) {
        h.forEach(function(n) {
            n(e, t)
        })
    }

    function E() {
        var e;
        return ((e = y.location.state) == null ? void 0 : e.previousLocation) != null
    }
    var k = y;
    l.ACTION = u, l.getPath = c, l.getQuery = d, l.getURL = m, l.mergeQueryIntoPersistentParams = p, l.redirect = f, l.setCometRouterDispatcher = v, l.getCometRouterDispatcher = S, l.setCometCurrentRoute = R, l.notifyListeners = L, l.canGoBack = E, l.browserHistory = k
}), 98)