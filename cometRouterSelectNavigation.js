__d("cometRouterSelectNavigation", ["CometRouterLogEventUtils", "FBLogger", "cometRouterLogger", "getSecondTopViewInfo", "getTopMostRoute", "isTransparentPushView"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.pushViewStack && e.pushViewStack.length ? e.pushViewStack[e.pushViewStack.length - 1] : e.main
    }

    function s(e, t, n, o, a) {
        var i, l = (i = e.canBePushView) != null ? i : !1;
        if (n === "content")
            if (o.isCometRootContainer !== !0) {
                var s, u;
                r("FBLogger")("comet_infra").mustfix("Asked for a target content but the current view isn't a container. From URL: %s\n        trace policy: %s, To: %s trace policy: %s", o.url, (s = o.tracePolicy) != null ? s : "", e.url, (u = e.tracePolicy) != null ? u : "")
            } else {
                if (e.hostableView) return {
                    action: "loadHosted",
                    target: {
                        route: e,
                        view: e.hostableView
                    }
                };
                var c, d;
                r("FBLogger")("comet_infra").mustfix("Asked for a target content but the to route doesnt support a content view. From URL: %s\n          trace policy: %s, To: %s trace policy: %s", o.url, (c = o.tracePolicy) != null ? c : "", e.url, (d = e.tracePolicy) != null ? d : "")
            }
        else if (n === "self") return t === "hostedView" ? {
            action: "loadHosted",
            target: {
                route: e,
                view: e.hostableView
            }
        } : t === "pushView" && l ? {
            action: "replacePushView",
            target: {
                route: e,
                view: e.rootView
            }
        } : {
            action: "loadTab",
            target: {
                route: e,
                view: e.rootView
            }
        };
        if (l) {
            if (e.replacePushViewOfSameTracePolicy === !0 && a.pushViewStack) {
                var m = a.pushViewStack[a.pushViewStack.length - 1];
                if ((m == null ? void 0 : m.route.tracePolicy) === e.tracePolicy) return {
                    action: "replacePushView",
                    target: {
                        route: e,
                        view: e.rootView
                    }
                }
            }
            return {
                action: "addPushView",
                target: {
                    route: e,
                    view: e.rootView
                }
            }
        } else return {
            action: "loadTab",
            target: {
                route: e,
                view: e.rootView
            }
        }
    }

    function u(e, t, n, a, i, l) {
        var s = c(e, t, n, a, i, l);
        return r("cometRouterLogger").log({
            action: s.action,
            eventName: o("CometRouterLogEventUtils").CometRouterLoggingEvent.NAVIGATION_ACTION_RESOLVED,
            nav: s
        }), s
    }

    function c(t, n, o, a, i, l) {
        var u, c, d = e(a),
            m = d.route,
            p = t.backgroundRouteConfig,
            _ = p == null ? void 0 : p.allowedTracePolicies,
            f = n;
        n == null && r("isTransparentPushView")(t) && r("isTransparentPushView")(m) && (f = l);
        var g = s(t, o != null ? o : "rootView", f, m, a);
        if (p == null || _ == null) return g;
        var h = p.defaultBackgroundUrl,
            y;
        switch (g.action) {
            case "addPushView":
            case "loadHosted":
                y = (u = r("getTopMostRoute")(a)) == null ? void 0 : u.tracePolicy;
                break;
            case "replacePushView":
                y = (c = r("getSecondTopViewInfo")(a)) == null || (c = c.routeInfo) == null || (c = c.route) == null ? void 0 : c.tracePolicy;
                break
        }
        if (y != null && _.includes(y)) return g;
        var C = i.getRoute(h);
        if (C == null || (C == null ? void 0 : C.type) !== "valid_route") {
            var b, v;
            return r("FBLogger")("comet_infra").mustfix("Background Route is not been fetched successfully. From URL:\n        %s trace policy: %s, To: %s trace policy: %s,\n        with default background URL %s", m.url, (b = m.tracePolicy) != null ? b : "", t.url, (v = t.tracePolicy) != null ? v : "", h), {
                action: "loadTab",
                target: {
                    route: t,
                    view: t.rootView
                }
            }
        }
        return {
            action: "loadTab",
            modal: {
                route: t,
                view: t.rootView
            },
            target: {
                route: C,
                view: C.rootView
            }
        }
    }
    l.default = u
}), 98)