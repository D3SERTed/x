__d("PolarisRoutePropUtils", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = (function() {
            function e(e) {
                this.routePropQE = e
            }
            var t = e.prototype;
            return t.getBool = function(t, n) {
                return n === void 0 && (n = !1), this.routePropQE == null || typeof this.routePropQE[t] != "boolean" ? n : this.routePropQE[t]
            }, t.getString = function(t, n) {
                return n === void 0 && (n = null), this.routePropQE == null || typeof this.routePropQE[t] != "string" ? n : this.routePropQE[t]
            }, t.getNumber = function(t, n) {
                return n === void 0 && (n = null), this.routePropQE == null || typeof this.routePropQE[t] != "number" ? n : this.routePropQE[t]
            }, e
        })();

    function d(e) {
        var t = e.children,
            n = e.qeValues,
            r = n === void 0 ? void 0 : n,
            o = e.routeProps,
            a = o === void 0 ? void 0 : o,
            i = u(function() {
                return {
                    routeProp: new c(a),
                    routePropQE: new c(r)
                }
            }, [r, a]);
        return s.jsx(m.Provider, {
            value: i,
            children: t
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";
    var m = s.createContext({
        routeProp: new c,
        routePropQE: new c
    });
    l.PolarisRoutePropContextProvider = d, l.PolarisRoutePropContext = m
}), 98)