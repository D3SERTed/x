__d("FbtReactUtil", [], (function(t, n, r, o, a, i) {
    var e = typeof Symbol == "function" && Symbol.for && Symbol.for("react.element") || 60103,
        l = !1,
        s = {
            REACT_ELEMENT_TYPE: e,
            injectReactShim: function(t) {
                var e = {
                    validated: !0
                };
                l ? Object.defineProperty(t, "_store", {
                    configurable: !1,
                    enumerable: !1,
                    writable: !1,
                    value: e
                }) : t._store = e
            }
        };
    a.exports = s
}), null)