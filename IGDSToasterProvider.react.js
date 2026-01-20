__d("IGDSToasterProvider.react", ["CometPlaceholder.react", "IGDSPrivateBasePortal.react", "IGDSPrivateToasterContext", "IGDSToasterUtils", "deferredLoadComponent", "react", "react-compiler-runtime", "requireDeferred", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useReducer,
        c = r("deferredLoadComponent")(r("requireDeferred")("IGDSPrivateToaster.react").__setRef("IGDSToasterProvider.react"));

    function d(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.children,
            a = e["data-testid"],
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = [], t[0] = l) : l = t[0];
        var d = u(o("IGDSToasterUtils").itemsReducer, l),
            m = d[0],
            p = d[1],
            _;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (_ = function() {
            return {
                add: function(t, n) {
                    var e = o("IGDSToasterUtils").createItemKey(),
                        r = function() {
                            return p({
                                key: e,
                                type: "remove"
                            })
                        };
                    return p({
                        config: n,
                        key: e,
                        onAfterHide: r,
                        toast: t,
                        type: "add"
                    }), e
                },
                clear: function() {
                    return p({
                        type: "hideAll"
                    })
                },
                remove: function(t) {
                    return p({
                        key: t,
                        type: "hide"
                    })
                }
            }
        }, t[1] = _) : _ = t[1];
        var f = r("useStable")(_),
            g;
        t[2] !== a || t[3] !== m ? (g = m.length > 0 && s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: s.jsx(r("IGDSPrivateBasePortal.react"), {
                target: document.body,
                children: s.jsx(c, {
                    "data-testid": void 0,
                    items: m
                })
            })
        }), t[2] = a, t[3] = m, t[4] = g) : g = t[4];
        var h;
        t[5] !== n || t[6] !== m || t[7] !== g ? (h = s.jsxs(o("IGDSPrivateToasterContext").IGDSPrivateToasterItemsContext.Provider, {
            value: m,
            children: [n, g]
        }), t[5] = n, t[6] = m, t[7] = g, t[8] = h) : h = t[8];
        var y;
        return t[9] !== f || t[10] !== h ? (y = s.jsx(o("IGDSPrivateToasterContext").IGDSPrivateToasterContext.Provider, {
            value: f,
            children: h
        }), t[9] = f, t[10] = h, t[11] = y) : y = t[11], y
    }
    l.default = d
}), 98)