__d("XMDSMiniToastProvider.react", ["BasePortal.react", "CDSMiniToastContext", "CDSMiniToastIDContext", "CometPlaceholder.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useMemo,
        m = u.useRef,
        p = u.useState;

    function _(e) {
        var t = e.children,
            n = m(1),
            o = p({}),
            a = o[0],
            l = o[1],
            u = c(function(e) {
                var t = "minitoast-" + n.current++;
                return l(function(n) {
                    var r;
                    return babelHelpers.extends({}, n, (r = {}, r[t] = e, r))
                }), t
            }, []),
            _ = c(function(e) {
                l(function(t) {
                    var n = babelHelpers.extends({}, t);
                    return delete n[e], n
                })
            }, []),
            g = d(function() {
                return {
                    activeToasts: a,
                    add: u,
                    remove: _
                }
            }, [a, u, _]);
        return s.jsxs(r("CDSMiniToastContext").Provider, {
            value: g,
            children: [t, Object.keys(a).length > 0 && s.jsx(r("BasePortal.react"), {
                hidden: Object.keys(a).length === 0,
                target: document.body,
                xstyle: f.root,
                children: Object.keys(a).map(function(e) {
                    return s.jsx(r("CometPlaceholder.react"), {
                        fallback: null,
                        name: i.id,
                        children: s.jsx(r("CDSMiniToastIDContext").Provider, {
                            value: e,
                            children: a[e]
                        })
                    }, e)
                })
            })]
        })
    }
    _.displayName = _.name + " [from " + i.id + "]";
    var f = {
        root: {
            alignItems: "x6s0dn4",
            bottom: "x1ey2m1c",
            display: "x78zum5",
            flexDirection: "xdt5ytf",
            insetInlineEnd: "xtijo5x",
            insetInlineStart: "x1o0tod",
            left: null,
            right: null,
            justifyContent: "xl56j7k",
            pointerEvents: "x47corl",
            position: "xixxii4",
            top: "x13vifvy",
            zIndex: "x1ladpmw",
            $$css: !0
        }
    };
    l.default = _
}), 98)