__d("cometRouterReducer", ["CometProductAttribution", "CometRouterLogEventUtils", "FBLogger", "cometRouterLogger", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, o) {
        var a = "pushView-key-" + r("uuidv4")();
        return babelHelpers.extends({}, t, {
            depth: 1,
            key: a,
            mutableState: {
                isPurged: function() {
                    return o != null && (o == null ? void 0 : o.has(a))
                }
            },
            productAttribution: n,
            route: e
        })
    }

    function s(t, n, r, o, a, i, l) {
        var s = e(n, o, a, i),
            u = r.main,
            c = r.pushViewStack,
            d = (c || []).concat(s);
        return l != null && i != null && d.slice(0, Math.max(d.length - l, 0)).forEach(function(e) {
            i.add(e.key)
        }), babelHelpers.extends({}, r, {
            main: u,
            pushViewStack: d,
            routeKey: t
        })
    }

    function u(t, n, o, a, i, l) {
        var s = o.pushViewStack != null ? [].concat(o.pushViewStack) : [],
            u = !!s.length;
        if (u) {
            var c = s[s.length - 1];
            s[s.length - 1] = babelHelpers.extends({}, i, {
                depth: a ? c.depth : c.depth + 1,
                key: c.key,
                mutableState: {},
                productAttribution: l,
                route: n
            })
        } else r("FBLogger")("comet_infra").mustfix("replacePushView called without an existing push view"), s.push(e(n, i, l));
        return babelHelpers.extends({}, o, {
            pushViewStack: s,
            routeKey: t
        })
    }

    function c(e) {
        return e.pushViewStack && e.pushViewStack.length ? e.pushViewStack[e.pushViewStack.length - 1] : e.main
    }

    function d(e, t, n, o, a) {
        var i = c(n).route;
        if (i.isCometRootContainer !== !0) throw r("FBLogger")("comet_infra").mustfixThrow("Tried to load a content view into a non-root");
        var l = t.hostableView;
        if (!l) throw r("FBLogger")("comet_infra").mustfixThrow("Tried to load a content route without a contentView");
        return babelHelpers.extends({}, n, {
            hosted: babelHelpers.extends({}, o, {
                mutableState: {},
                productAttribution: a,
                route: t
            }),
            routeKey: e
        })
    }

    function m(e, t, n, r) {
        return {
            main: babelHelpers.extends({}, n, {
                mutableState: {},
                productAttribution: r,
                route: t
            }),
            routeKey: e
        }
    }

    function p(e, t, n, r, a) {
        var i = o("CometProductAttribution").getRouteInfoForDispatch(t, a),
            l = i.productAttribution,
            s = r != null ? r : {},
            u = s.fromLink,
            c = s.linkContext,
            d = s.navChainContent,
            m = s.trackingNodes,
            p = o("CometProductAttribution").getProductAttributionFromRoute(e, u, i, c, m, n, d);
        return (u == null || c == null) && (p = babelHelpers.extends({}, p, {
            0: l == null ? void 0 : l[0]
        })), p
    }

    function _(e, t, n, a) {
        var i = n.payload,
            l = i.dispatchedFrom,
            c = i.productAttributionUpdateProps,
            _ = i.routeInfoExtras,
            f = i.to,
            g = i.wasHistoryReplaced,
            h = p(f, t, g, c, l);
        switch (r("cometRouterLogger").log({
                action: n,
                eventName: o("CometRouterLogEventUtils").CometRouterLoggingEvent.NAVIGATION_ACTION_EXECUTED
            }), n.__type) {
            case "loadHosted":
                return d(e, f, t, _, h);
            case "replacePushView":
                return u(e, f, t, g, _, h);
            case "addPushView":
                return s(e, f, t, _, h, a, n.payload.pushViewStackLimit);
            case "loadTab":
                return m(e, f, _, h);
            default:
                throw r("FBLogger")("comet_infra").mustfixThrow("Invalid action passed to cometRouterReducer: %s}", n.__type)
        }
    }
    l.default = _
}), 98)