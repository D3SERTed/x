__d("WebBloksIGShoppingNavBarExtensionHandler", ["WebBloksComponentContext", "react", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.node;
        r("vulture")("yEWMUtGZBwQWI6xrKt49n5jBXfE=");
        var a = o("WebBloksComponentContext").useWebBloksContext(),
            i = a.objectSet,
            l = i.getNullableComponentForName("ig.components.ShoppingNavBarExtension"),
            u = n.makeCopy({
                children: t
            });
        return l ? s.jsx(l, {
            node: u
        }) : t
    }
    u.displayName = u.name + " [from " + i.id + "]";
    var c = {
            hasLayoutWrapper: function() {
                return !0
            },
            wrap: function(t, n) {
                return s.jsx(u, {
                    node: t,
                    children: n
                })
            }
        },
        d = c;
    l.default = d
}), 98)