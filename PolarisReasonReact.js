__d("PolarisReasonReact", ["PolarisReact", "PolarisReasonReactOptimizedCreateClass", "Polarisbs_caml_builtin_exceptions", "Polarisbs_curry", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("Polarisbs_curry")),
        s = r("xigRequireInterop")(n("Polarisbs_caml_builtin_exceptions")),
        u = r("xigRequireInterop")(n("PolarisReasonReactOptimizedCreateClass"));

    function c(e, t, r) {
        var o = [e, t].concat(r);
        return n("PolarisReact").createElement.apply(null, o)
    }

    function d() {
        return 0
    }

    function m() {
        return !0
    }

    function p(e) {
        return e[1]
    }

    function _() {
        return "RenderNotImplemented"
    }

    function f() {
        return 0
    }

    function g(e, t) {
        return 0
    }

    function h() {
        return 0
    }

    function y(t, n, r) {
        var o = t.reasonProps;
        if (o == null) {
            if (n) return [e._1(n[0], t)];
            throw [s.invalid_argument, "A JS component called the Reason component " + (r + " which didn't implement the JS->Reason React props conversion.")]
        } else return o
    }

    function C(e) {
        for (var t = e, n = [];;) {
            var r = t;
            if (r) {
                n.push(r[0]), t = r[1];
                continue
            } else return n.reverse()
        }
    }

    function b(t) {
        return u.createClass({
            displayName: t,
            subscriptions: null,
            self: function(t, n) {
                var e = this;
                return [e.handleMethod, t, n, e.sendMethod, e.onUnmountMethod]
            },
            transitionNextTotalState: function(t, n) {
                if (typeof n == "number") return [0, t];
                switch (n.tag | 0) {
                    case 0:
                        return [0, {
                            reasonState: n[0]
                        }];
                    case 1:
                        return [
                            [n[0]], t
                        ];
                    case 2:
                        return [
                            [n[1]], {
                                reasonState: n[0]
                            }
                        ]
                }
            },
            getInitialState: function() {
                var n = this,
                    r = y(n.props, n.jsPropsToReason, t);
                return {
                    reasonState: e._1(r[0][10], 0)
                }
            },
            componentDidMount: function() {
                var n = this,
                    r = this,
                    o = y(r.props, r.jsPropsToReason, t),
                    a = o[0],
                    i = r.state,
                    l = i.reasonState,
                    s = n.self(l, a[11]);
                if (a[13] !== h) {
                    var u = C(e._1(a[13], s)).map(function(t) {
                        var n = t[1],
                            r = e._1(t[0], 0);
                        return function() {
                            return e._1(n, r)
                        }
                    });
                    n.subscriptions = u
                }
                return a[4] !== d ? e._1(a[4], s) : 0
            },
            componentDidUpdate: function(r, o) {
                var n = this,
                    a = this,
                    i = a.state,
                    l = i.reasonState,
                    s = a.props,
                    u = y(s, a.jsPropsToReason, t),
                    c = u[0];
                if (c[5] !== d) {
                    var m = r === s,
                        p = m ? u : y(r, a.jsPropsToReason, t),
                        _ = o.reasonState,
                        f = n.self(l, c[11]),
                        g = f[0],
                        h = p[0][11],
                        C = f[3],
                        b = f[4],
                        v = [g, _, h, C, b];
                    return e._1(c[5], [v, f])
                } else return 0
            },
            componentWillUnmount: function() {
                var n = this,
                    r = this,
                    o = y(r.props, r.jsPropsToReason, t),
                    a = o[0],
                    i = r.state,
                    l = i.reasonState;
                a[6] !== d && e._1(a[6], n.self(l, a[11]));
                var s = n.subscriptions;
                return s !== null && s.forEach(function(t) {
                    return e._1(t, 0)
                }), 0
            },
            componentWillUpdate: function(r, o) {
                var n = this,
                    a = this,
                    i = y(r, a.jsPropsToReason, t),
                    l = i[0];
                if (l[7] !== d) {
                    var s = a.props,
                        u = r === s,
                        c = u ? i : y(s, a.jsPropsToReason, t),
                        m = a.state,
                        p = m.reasonState,
                        _ = o.reasonState,
                        f = n.self(_, l[11]),
                        g = f[0],
                        h = c[0][11],
                        C = f[3],
                        b = f[4],
                        v = [g, p, h, C, b];
                    return e._1(l[7], [v, f])
                } else return 0
            },
            componentWillReceiveProps: function(r) {
                var n = this,
                    o = this,
                    a = y(r, o.jsPropsToReason, t),
                    i = a[0];
                if (i[3] !== p) {
                    var l = o.props,
                        s = r === l,
                        u = s ? a : y(l, o.jsPropsToReason, t),
                        c = u[0];
                    return o.setState(function(t, r) {
                        var o = t.reasonState,
                            a = n.self(o, c[11]),
                            l = e._1(i[3], a);
                        return l !== t ? {
                            reasonState: l
                        } : t
                    }, null)
                } else return 0
            },
            shouldComponentUpdate: function(r, o, a) {
                var n = this,
                    i = this,
                    l = i.props,
                    s = y(i.props, i.jsPropsToReason, t),
                    u = r === l,
                    c = u ? s : y(r, i.jsPropsToReason, t),
                    d = c[0],
                    p = o.reasonState,
                    _ = n.self(p, d[11]);
                if (d[8] !== m) {
                    var f = i.state,
                        g = f.reasonState,
                        h = _[0],
                        C = s[0][11],
                        b = _[3],
                        v = _[4],
                        S = [h, g, C, b, v];
                    return e._1(d[8], [S, _])
                } else return !0
            },
            onUnmountMethod: function(t) {
                var e = this,
                    n = e.subscriptions;
                return n !== null ? (n.push(t), 0) : (e.subscriptions = [t], 0)
            },
            handleMethod: function(r) {
                var n = this,
                    o = this;
                return function(a) {
                    var i = o.state,
                        l = i.reasonState,
                        s = y(o.props, o.jsPropsToReason, t);
                    return e._2(r, a, n.self(l, s[0][11]))
                }
            },
            sendMethod: function(r) {
                var n = this,
                    o = this,
                    a = y(o.props, o.jsPropsToReason, t),
                    i = a[0];
                if (i[12] !== g) {
                    var l = [function() {
                            return 0
                        }],
                        s = e._1(i[12], r);
                    return o.setState(function(t, r) {
                        var o = t.reasonState,
                            a = e._1(s, o);
                        if (a === 0) return null;
                        var i = n.transitionNextTotalState(t, a),
                            u = i[1],
                            c = i[0];
                        return c && (l[0] = c[0]), u !== t ? u : null
                    }, n.handleMethod(function(t, n) {
                        return e._1(l[0], n)
                    }))
                } else return 0
            },
            render: function() {
                var n = this,
                    r = this,
                    o = y(r.props, r.jsPropsToReason, t),
                    a = o[0],
                    i = r.state,
                    l = i.reasonState;
                return e._1(a[9], n.self(l, a[11]))
            }
        })
    }

    function v(e) {
        return [e, b(e), [0], p, d, d, d, d, m, _, f, 0, g, h, 0]
    }
    var S = v,
        R = v,
        L = v,
        E = v;

    function k(t, r, o) {
        var a = t ? t[0] : void 0,
            i = r ? r[0] : void 0,
            l = [o],
            s = o[14];
        return s ? e._2(s[0], a, i) : n("PolarisReact").createElement(o[1], {
            key: a,
            ref: i,
            reasonProps: l
        })
    }

    function I(e, t) {
        var n = e[1].prototype;
        return n.jsPropsToReason = [t], e[1]
    }
    var T = v("interop");

    function D(e, t, r) {
        var o = [function(o, a) {
            var i = e,
                l = t,
                s = r,
                u = o,
                c = a,
                d = Object.assign(Object.assign({}, l), {
                    ref: c,
                    key: u
                }),
                m = [i, d].concat(s);
            return n("PolarisReact").createElement.apply(null, m)
        }];
        return [T[0], T[1], T[2], T[3], T[4], T[5], T[6], T[7], T[8], T[9], T[10], T[11], T[12], T[13], o]
    }

    function x(e) {
        if (typeof Event == "function") return new Event(e);
        var t = document.createEvent("Event");
        return t.initEvent(e, !0, !0), t
    }

    function $() {
        var e = typeof window == "undefined" ? void 0 : window;
        if (e !== void 0) {
            var t = e.location.pathname;
            switch (t) {
                case "":
                case "/":
                    return 0;
                default:
                    for (var n = t.slice(1), r = n[n.length - 1 | 0], o = r === "/" ? n.slice(0, -1) : n, a = o.split("/"), i = a.length - 1 | 0, l = 0;;) {
                        var s = l,
                            u = i;
                        if (u < 0) return s;
                        l = [a[u], s], i = u - 1 | 0
                    }
            }
        } else return 0
    }

    function P() {
        var e = typeof window == "undefined" ? void 0 : window;
        if (e !== void 0) {
            var t = e.location.hash;
            switch (t) {
                case "":
                case "#":
                    return "";
                default:
                    return t.slice(1)
            }
        } else return ""
    }

    function N() {
        var e = typeof window == "undefined" ? void 0 : window;
        if (e !== void 0) {
            var t = e.location.search;
            switch (t) {
                case "":
                case "?":
                    return "";
                default:
                    return t.slice(1)
            }
        } else return ""
    }

    function M(e) {
        var t = typeof history == "undefined" ? void 0 : history,
            n = typeof window == "undefined" ? void 0 : window;
        return t !== void 0 && n !== void 0 && (t.pushState(null, "", e), n.dispatchEvent(x("popstate"))), 0
    }

    function w() {
        return [$(0), P(0), N(0)]
    }

    function A(t) {
        var n = typeof window == "undefined" ? void 0 : window;
        if (n !== void 0) {
            var r = function() {
                return e._1(t, w(0))
            };
            return n.addEventListener("popstate", r), r
        } else return function() {
            return 0
        }
    }

    function F(e) {
        var t = typeof window == "undefined" ? void 0 : window;
        return t !== void 0 && t.removeEventListener("popstate", e), 0
    }

    function O() {
        return 0
    }

    function B(t, n, r) {
        return e._1(t, r), e._1(n, r)
    }
    var W = [O, B],
        q = [M, A, F, w];
    l.statelessComponent = S, l.statelessComponentWithRetainedProps = R, l.reducerComponent = L, l.reducerComponentWithRetainedProps = E, l.element = k, l.wrapReasonForJs = I, l.createDomElement = c, l.wrapJsForReason = D, l.Router = q, l.Callback = W
}), 34)