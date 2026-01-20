__d("useCometScrollAnchor", ["BaseDOMContainer.react", "BaseViewportMarginsContext", "CometScrollAnchorContext", "ExecutionEnvironment", "FBLogger", "HiddenSubtreePassiveContext", "react", "scrollTo"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["arbitraryMargin", "verticalAlign"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.createContext,
        p = d.useContext,
        _ = d.useEffect,
        f = d.useMemo,
        g = d.useRef,
        h = d.useState,
        y = 16,
        C = m(null);

    function b(t, n, o) {
        var a = o != null ? o : {},
            i = a.arbitraryMargin,
            l = i === void 0 ? y : i,
            s = a.verticalAlign,
            u = s === void 0 ? "top" : s,
            c = babelHelpers.objectWithoutPropertiesLoose(a, e),
            d = g(null),
            m = p(r("CometScrollAnchorContext")),
            b = f(function() {
                return n !== null && t === (m == null ? void 0 : m.key) && n === (m == null ? void 0 : m.value)
            }, [t, m == null ? void 0 : m.key, m == null ? void 0 : m.value, n]),
            v = p(r("HiddenSubtreePassiveContext")),
            S = h(!v.getCurrentState().hiddenOrBackgrounded),
            R = S[0],
            L = S[1],
            E = p(r("BaseViewportMarginsContext")),
            k = g(null),
            I = p(C),
            T = function() {
                var e = d.current;
                if (e != null) {
                    var t = document.documentElement;
                    if (t == null) {
                        r("FBLogger")("comet_ui").mustfix("There is no documentElement accessible on document");
                        return
                    }
                    var n = t.clientHeight,
                        o = e.getBoundingClientRect(),
                        a = 0;
                    switch (u) {
                        case "top":
                            a = o.top - l - E.top;
                            break;
                        case "center":
                            a = o.top - E.top - (n - E.top - E.bottom) / 2 + o.height / 2;
                            break;
                        case "bottom":
                            a = o.bottom - n + l + E.bottom;
                            break
                    }
                    var i = window.pageYOffset + a,
                        s = document.body,
                        p = I != null ? I : s;
                    if ((m == null ? void 0 : m.disableScrollFixer) !== !0 && s != null && p != null && s.scrollHeight < i + window.innerHeight) {
                        var _ = k.current = document.createElement("div");
                        _.className = "x1n2onr6 x1i1rx1s x8knxv4", _.style.marginTop = "-" + (s.scrollHeight - i) + "px", _.style.height = window.innerHeight + "px", p.appendChild(_)
                    }
                    r("scrollTo")(babelHelpers.extends({}, c, {
                        top: i
                    }))
                }
            },
            D = g(T);
        return _(function() {
            D.current = T
        }, void 0), _(function() {
            if (b) {
                if (R) return D.current(),
                    function() {
                        var e = k.current;
                        e != null && e.parentNode != null && (e.parentNode.removeChild(e), k.current = null)
                    };
                var e = v.subscribeToChanges(function(e) {
                    var t = e.hiddenOrBackgrounded;
                    return L(!t)
                });
                return function() {
                    return e.remove()
                }
            }
        }, [v, b, R]), d
    }

    function v(e) {
        var t = e.children,
            n = f(function() {
                return (s || (s = r("ExecutionEnvironment"))).canUseDOM ? document.createElement("div") : null
            }, []);
        return c.jsxs(c.Fragment, {
            children: [c.jsx(C.Provider, {
                value: n,
                children: t
            }), c.jsx(r("BaseDOMContainer.react"), {
                node: n
            })]
        })
    }
    v.displayName = v.name + " [from " + i.id + "]", l.CometScrollAnchorMountingPointContext = C, l.useCometScrollAnchor = b, l.CometScrollFixerRoot = v
}), 98)