__d("CometRouteMapper", ["CometRoutePathComparator", "ConstUriUtils", "FBLogger", "buildCometRouteFromDefinition", "buildRouteParams", "getURLPathParser", "normalizeCometRouterConstUri", "stableStringify"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {};

    function s(e, t) {
        return r("stableStringify")(r("buildRouteParams")(e, t, "significant"))
    }

    function u(e) {
        var t = e.instanceParams,
            n = e.routeParams,
            o = e.routePath,
            a = r("buildRouteParams")(n, t, "path");
        return {
            pathParams: a,
            results: {},
            routeParams: n,
            routePath: o
        }
    }

    function c(e, t, n, a) {
        var i = s(t.routeParams, babelHelpers.extends({}, t.pathParams, n)),
            l = t.results[i];
        if (l == null) return null;
        if (l.type === "routeMatch") return c(e, l.routeMatch, n, a);
        if (l.type === "routeRedirect") {
            var u = l.routeRedirect,
                d = "",
                p = o("ConstUriUtils").getUri(u.url);
            if (u.useCurrentPath === !0 && p != null) {
                var _, f = p.getQueryParams();
                p = (_ = o("ConstUriUtils").getUri(e)) == null || (_ = _.replaceQueryParams(new Map)) == null ? void 0 : _.addQueryParams(f)
            }
            if (l.routeRedirect.useCurrentParams === !0 && p != null) {
                var g, h = p.getQueryParams();
                p = (g = p.addQueryParams(new Map(Object.entries(n)))) == null ? void 0 : g.addQueryParams(h)
            }
            if (l.routeRedirect.currentUrlParam != null && p != null) {
                var y = S(e, l.routeRedirect.currentUrlAdditionalParams);
                l.routeRedirect.currentUrlParam != null && (p = p.addQueryParam(l.routeRedirect.currentUrlParam, y))
            }
            return p != null && (p = p.removeQueryParams(l.routeRedirect.strip)), d = p != null ? p.toString() : "", m(d, a)
        }
        if (l.type === "routeDefinition") {
            var C = babelHelpers.extends({}, t.pathParams, n);
            return r("buildCometRouteFromDefinition")(l.routeDefinition, e, r("buildRouteParams")(t.routeParams, C, null), t.routePath)
        }
        if (l.type === "routeResolver") {
            var b = l.routeResolver;
            try {
                var v = r("normalizeCometRouterConstUri")(e),
                    R = o("ConstUriUtils").getUri(v);
                if (R != null) {
                    var L = b.syncResolve(null, R);
                    if (L != null && L.type === "route_definition") return L.getRoute()
                }
            } catch (t) {
                r("FBLogger")("comet_infra").warn("Sync resolution failed for routeResolver with URL: %s", e)
            }
            return null
        }
        return r("FBLogger")("comet_infra").mustfix("CometRouteMapper encountered an invalid result type %s", l.type), null
    }

    function d(e) {
        for (var t of p) {
            var n = t.pathConflicts,
                o = t.results,
                a = t.routeParams,
                i = t.routePath,
                l = y(i);
            if (l.test(e) && !n.some(function(t) {
                    return C(t, e)
                })) {
                var u = e.getQueryData(),
                    c = l.getParams(e),
                    d = e.toString(),
                    m = babelHelpers.extends({}, u, c != null ? c : {}),
                    _ = s(a, m),
                    f = o[_];
                return f == null ? null : r("buildCometRouteFromDefinition")(f, d, r("buildRouteParams")(a, m, null), i)
            }
        }
        return null
    }

    function m(t, n) {
        n === void 0 && (n = {});
        var a = r("normalizeCometRouterConstUri")(t);
        if (n[t] === !0) return r("FBLogger")("comet_infra").mustfix("CometRouteMapper encountered cyclic redirect %s", t), null;
        n[t] = !0;
        var i = "",
            l = {},
            s = o("ConstUriUtils").getUri(a);
        s != null && (l = Object.fromEntries(s.getQueryParams()), i = s.getPath());
        var u = e[i];
        if (u != null) {
            var m = c(a, u, l, n);
            if (m != null) return m
        }
        return s != null ? d(s) : null
    }
    var p = [];

    function _(e, t, n, r, a) {
        if (r != null) {
            var i = p.find(function(t) {
                return t.routePath === e
            });
            if (i == null) {
                for (var l = 0, u = p.length; l < u;) {
                    var c = Math.floor((l + u) / 2),
                        d = o("CometRoutePathComparator").compare(p[c].routePath, e, p[c].routeParams, t, !1);
                    d < 0 ? l = c + 1 : u = c
                }
                i = {
                    pathConflicts: r,
                    results: {},
                    routeParams: t,
                    routePath: e
                }, p.splice(l, 0, i)
            }
            var m = s(t, a != null ? a : {});
            i.results[m] = n
        }
    }

    function f(e, t) {
        var n = t.instanceParams,
            r = t.routeConflicts,
            o = t.routeParams,
            a = t.routePath;
        e.type === "routeDefinition" && a != null && r != null && b(a) && _(a, o, e.routeDefinition, r[a], n)
    }

    function g(e) {
        for (var t of e) {
            var n = t.routeDefinition,
                r = t.routeParams,
                o = t.routePath,
                a = t.routePathConflicts;
            b(o) ? _(o, r, n, a) : R(o, n, [{
                instanceParams: {},
                routeParams: r,
                routePath: o
            }])
        }
    }
    var h = new Map;

    function y(e) {
        var t = h.get(e);
        return t || (t = r("getURLPathParser")(e), h.set(e, t)), t
    }

    function C(e, t) {
        var n = y(e);
        return n.test(t)
    }

    function b(e) {
        return e.includes("{")
    }

    function v(t, n, a) {
        var i = "",
            l = {},
            c = r("normalizeCometRouterConstUri")(t),
            d = o("ConstUriUtils").getUri(c);
        d != null && (l = Object.fromEntries(d.getQueryParams()), i = d.getPath());
        var m = e[i];
        m == null && (m = e[i] = u(a[0]), f(n, a[0]));
        var p = m;
        a.slice(1).forEach(function(e) {
            var t = p,
                r = t.results,
                o = s(p.routeParams, babelHelpers.extends({}, p.pathParams, l)),
                a = u(e);
            f(n, e), r[o] = {
                routeMatch: a,
                type: "routeMatch"
            }, p = a
        });
        var _ = s(p.routeParams, babelHelpers.extends({}, p.pathParams, l));
        p.results[_] = n
    }

    function S(e, t) {
        var n = e;
        if (t && t.size > 0) {
            var r = o("ConstUriUtils").getUri(e);
            r != null && (r = r.addQueryParams(t)), r != null && (n = r.toString())
        }
        return n
    }

    function R(e, t, n) {
        if (t.prefetchable !== !1) {
            var r = {
                routeDefinition: t,
                type: "routeDefinition"
            };
            v(e, r, n)
        }
    }

    function L(e, t, n) {
        var r = {
            routeResolver: t,
            type: "routeResolver"
        };
        v(e, r, n)
    }

    function E(e, t, n) {
        if (t.prefetchable !== !1) {
            var r = {
                routeRedirect: t,
                type: "routeRedirect"
            };
            v(e, r, n)
        }
    }

    function k(t) {
        var n = new Set;
        if (Object.keys(e).forEach(function(r) {
                if (r.startsWith(t)) {
                    var o;
                    n.add((o = e[r]) == null ? void 0 : o.routePath), delete e[r]
                }
            }), n.size > 0)
            for (var r = p.length - 1; r >= 0; r--) n.has(p[r].routePath) && p.splice(r, 1)
    }
    var I = null,
        T = {
            dump: I,
            getRoute: m,
            installPaths: g,
            installRedirect: E,
            installRoute: R,
            installRouteResolver: L,
            invalidatePath: k
        };
    l.default = T
}), 98)