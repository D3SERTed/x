__d("react-is-17.0.2", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        };

    function s() {
        var t = 60103,
            n = 60106,
            r = 60107,
            o = 60108,
            a = 60114,
            i = 60109,
            l = 60110,
            s = 60112,
            u = 60113,
            c = 60120,
            d = 60115,
            m = 60116,
            p = 60121,
            _ = 60122,
            f = 60117,
            g = 60129,
            h = 60131;
        if (typeof Symbol == "function" && Symbol.for) {
            var y = Symbol.for;
            t = y("react.element"), n = y("react.portal"), r = y("react.fragment"), o = y("react.strict_mode"), a = y("react.profiler"), i = y("react.provider"), l = y("react.context"), s = y("react.forward_ref"), u = y("react.suspense"), c = y("react.suspense_list"), d = y("react.memo"), m = y("react.lazy"), p = y("react.block"), _ = y("react.server.block"), f = y("react.fundamental"), g = y("react.debug_trace_mode"), h = y("react.legacy_hidden")
        }

        function C(e) {
            if (typeof e == "object" && e !== null) {
                var p = e.$$typeof;
                switch (p) {
                    case t:
                        switch (e = e.type, e) {
                            case r:
                            case a:
                            case o:
                            case u:
                            case c:
                                return e;
                            default:
                                switch (e = e && e.$$typeof, e) {
                                    case l:
                                    case s:
                                    case m:
                                    case d:
                                    case i:
                                        return e;
                                    default:
                                        return p
                                }
                        }
                    case n:
                        return p
                }
            }
        }
        var b = i,
            v = t,
            S = s,
            R = r,
            L = m,
            E = d,
            k = n,
            I = a,
            T = o,
            D = u;
        e.ContextConsumer = l, e.ContextProvider = b, e.Element = v, e.ForwardRef = S, e.Fragment = R, e.Lazy = L, e.Memo = E, e.Portal = k, e.Profiler = I, e.StrictMode = T, e.Suspense = D, e.isAsyncMode = function() {
            return !1
        }, e.isConcurrentMode = function() {
            return !1
        }, e.isContextConsumer = function(e) {
            return C(e) === l
        }, e.isContextProvider = function(e) {
            return C(e) === i
        }, e.isElement = function(e) {
            return typeof e == "object" && e !== null && e.$$typeof === t
        }, e.isForwardRef = function(e) {
            return C(e) === s
        }, e.isFragment = function(e) {
            return C(e) === r
        }, e.isLazy = function(e) {
            return C(e) === m
        }, e.isMemo = function(e) {
            return C(e) === d
        }, e.isPortal = function(e) {
            return C(e) === n
        }, e.isProfiler = function(e) {
            return C(e) === a
        }, e.isStrictMode = function(e) {
            return C(e) === o
        }, e.isSuspense = function(e) {
            return C(e) === u
        }, e.isValidElementType = function(e) {
            return typeof e == "string" || typeof e == "function" || e === r || e === a || e === g || e === o || e === u || e === c || e === h || typeof e == "object" && e !== null && (e.$$typeof === m || e.$$typeof === d || e.$$typeof === i || e.$$typeof === l || e.$$typeof === s || e.$$typeof === f || e.$$typeof === p || e[0] === _)
        }, e.typeOf = C
    }
    var u = !1;

    function c() {
        return u || (u = !0, s()), l.exports
    }
    var d = {},
        m = {
            exports: d
        };

    function p() {
        m.exports = c()
    }
    var _ = !1;

    function f() {
        return _ || (_ = !0, p()), m.exports
    }

    function g(e) {
        switch (e) {
            case void 0:
                return f()
        }
    }
    a.exports = g
}), null)