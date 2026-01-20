__d("WebBloksWrapper", ["WebBloksComponentContext", "WebBloksEnvironmentContext", "WebBloksExtensions", "WebBloksSSRUtils", "WebBloksStyle", "WebBloksTheme", "WebBloksViewpoint", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useLayoutEffect,
        m = u.useMemo,
        p = u.useRef,
        _ = function(t) {
            return t
        };

    function f(e, t, n) {
        var r = o("WebBloksEnvironmentContext").useWebBloksEnvironment().extensionHandlers,
            a = o("WebBloksComponentContext").useWebBloksContext(),
            i = o("WebBloksTheme").useTheme().getTheme(),
            l = e.getValues(),
            u = e.getStyle("flex"),
            d = u == null ? void 0 : u.get("aspect_ratio"),
            f = null,
            g = e.getStyle("collection"),
            C = (g == null ? void 0 : g.get("on_appear")) != null || (g == null ? void 0 : g.get("on_disappear")) != null,
            b = e.get("extensions"),
            v = m(function() {
                return o("WebBloksExtensions").processExtensions(b, r)
            }, [r, b]),
            S = p(e);
        S.current = e, c(function() {
            if (!(!v || v.length === 0)) {
                var e = [],
                    t = function(n) {
                        var t = r.get(n.styleId),
                            o = t == null ? void 0 : t.onMount;
                        if (o != null) {
                            var i = function() {
                                return o(n, S, a)
                            };
                            e.push(i)
                        }
                    };
                for (var n of v) t(n);
                if (e.length !== 0) return a.bloksContext.objectSet.mountEffectsQueue.enqueue(S.current.clientId, e),
                    function() {
                        a.bloksContext.objectSet.mountEffectsQueue.dispose(S.current.clientId)
                    }
            }
        }, []);
        var R = d != null || C || !!(v && v.length > 0),
            L = {
                "data-bloks-name": e.styleId,
                ref: n,
                id: e.get("html_id")
            };
        if (!R) return {
            hasWrapper: !1,
            wrapper: _,
            wrapperProps: L,
            stylesFromExtensions: f
        };
        var E = d != null;
        if (v)
            for (var k of v) {
                var I = r.get(k.styleId);
                I && (I.hasLayoutWrapper != null && I.hasLayoutWrapper(k) && (E = !0), I.getStyles && (f = babelHelpers.extends({}, f, I.getStyles(k, i))), Object.assign(L, I.getProps == null ? void 0 : I.getProps(k, e, a)))
            }
        var T = function(i) {
            var a = i;
            if (d != null && (a = s.jsx(h, {
                    aspectRatio: d,
                    children: a
                })), C && l._style != null && (a = s.jsx(y, {
                    style: l._style,
                    contextNode: e,
                    elementRef: n,
                    children: a
                })), v)
                for (var u of v) {
                    var c = r.get(u.styleId);
                    if (c) {
                        var m = c.wrap;
                        m && (a = m(u, a, e, n))
                    }
                }
            return E ? s.jsx("div", {
                className: o("WebBloksStyle").WebBloksStyles.container,
                style: babelHelpers.extends({}, t, {
                    aspectRatio: d
                }),
                children: a
            }) : a
        };
        return {
            hasWrapper: E,
            wrapper: T,
            wrapperProps: L,
            stylesFromExtensions: f
        }
    }
    var g = o("WebBloksStyle").createStyles({
        aspectRatioContainer: {
            width: "100%",
            pointerEvents: "none",
            overflow: "hidden"
        },
        aspectRatioContent: {
            bottom: 0,
            left: 0,
            overflow: "hidden",
            position: "absolute",
            right: 0,
            top: 0,
            padding: "inherit"
        },
        aspectRatioSVG: {
            height: "100%",
            width: "100%",
            display: "flex"
        }
    });

    function h(e) {
        var t = e.aspectRatio,
            n = e.children;
        return s.jsxs(s.Fragment, {
            children: [s.jsx("div", {
                "data-bloks-name": "bk.components.AspectRatio",
                className: g.aspectRatioContainer,
                style: {
                    aspectRatio: t
                },
                children: s.jsx("svg", {
                    "aria-hidden": "true",
                    xmlns: "http://www.w3.org/2000/svg",
                    height: 1,
                    width: t,
                    className: g.aspectRatioSVG
                })
            }), s.jsx("div", {
                "data-bloks-name": "bk.components.AspectRatio",
                className: g.aspectRatioContent,
                children: n
            })]
        })
    }
    h.displayName = h.name + " [from " + i.id + "]";

    function y(e) {
        var t = e.contextNode,
            n = e.children,
            r = e.style,
            a = e.elementRef;
        return o("WebBloksSSRUtils").canUseDOM ? C({
            contextNode: t,
            children: n,
            style: r,
            elementRef: a
        }) : n
    }

    function C(e) {
        var t = e.children,
            n = e.contextNode,
            r = e.elementRef,
            a = e.style,
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = i.executeCatch,
            s = i.bloksContext;

        function u(e) {
            var t = a == null ? void 0 : a.getExpression("on_appear"),
                r = a == null ? void 0 : a.getExpression("on_disappear");
            switch (e.state) {
                case "entered":
                    t != null && l(n, t, [s]);
                    break;
                case "exited":
                    r != null && l(n, r, [s]);
                    break
            }
        }
        var c = o("WebBloksViewpoint").useViewpoint({
            id: a.clientId.toString(),
            action: u
        });
        return d(function() {
            c.current = r.current
        }, [r, c]), t
    }
    C.displayName = C.name + " [from " + i.id + "]", l.default = f
}), 98)