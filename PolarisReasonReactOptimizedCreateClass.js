__d("PolarisReasonReactOptimizedCreateClass", ["react"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react"));

    function s(e, t) {
        return Object.assign(e, t)
    }
    var u = {},
        c = "mixins";

    function d(e) {
        return e
    }
    var m;
    m = {};
    var p = function(t, n, r) {
            var e = [],
                o = {
                    mixins: "DEFINE_MANY",
                    statics: "DEFINE_MANY",
                    propTypes: "DEFINE_MANY",
                    contextTypes: "DEFINE_MANY",
                    childContextTypes: "DEFINE_MANY",
                    getDefaultProps: "DEFINE_MANY_MERGED",
                    getInitialState: "DEFINE_MANY_MERGED",
                    getChildContext: "DEFINE_MANY_MERGED",
                    render: "DEFINE_ONCE",
                    componentWillMount: "DEFINE_MANY",
                    componentDidMount: "DEFINE_MANY",
                    componentWillReceiveProps: "DEFINE_MANY",
                    shouldComponentUpdate: "DEFINE_ONCE",
                    componentWillUpdate: "DEFINE_MANY",
                    componentDidUpdate: "DEFINE_MANY",
                    componentWillUnmount: "DEFINE_MANY",
                    updateComponent: "OVERRIDE_BASE"
                },
                a = {
                    displayName: function(t, n) {
                        t.displayName = n
                    },
                    mixins: function(t, n) {
                        if (n)
                            for (var e = 0; e < n.length; e++) m(t, n[e])
                    },
                    childContextTypes: function(t, n) {
                        t.childContextTypes = s({}, t.childContextTypes, n)
                    },
                    contextTypes: function(t, n) {
                        t.contextTypes = s({}, t.contextTypes, n)
                    },
                    getDefaultProps: function(t, n) {
                        t.getDefaultProps ? t.getDefaultProps = f(t.getDefaultProps, n) : t.getDefaultProps = n
                    },
                    propTypes: function(t, n) {
                        t.propTypes = s({}, t.propTypes, n)
                    },
                    statics: function(t, n) {
                        p(t, n)
                    },
                    autobind: function() {}
                };

            function i(e, t, n) {
                for (var r in t);
            }

            function l(e, t) {
                var n = Object.prototype.hasOwnProperty.call(o, t) ? o[t] : null;
                Object.prototype.hasOwnProperty.call(v, t)
            }

            function m(e, t) {
                if (t) {
                    var n = e.prototype,
                        r = n.__reactAutoBindPairs;
                    Object.prototype.hasOwnProperty.call(t, c) && a.mixins(e, t.mixins);
                    for (var i in t)
                        if (Object.prototype.hasOwnProperty.call(t, i) && i !== c) {
                            var s = t[i],
                                u = Object.prototype.hasOwnProperty.call(n, i);
                            if (l(u, i), Object.prototype.hasOwnProperty.call(a, i)) a[i](e, s);
                            else {
                                var d = Object.prototype.hasOwnProperty.call(o, i),
                                    m = typeof s == "function",
                                    p = m && !d && !u && t.autobind !== !1;
                                if (p) r.push(i, s), n[i] = s;
                                else if (u) {
                                    var _ = o[i];
                                    _ === "DEFINE_MANY_MERGED" ? n[i] = f(n[i], s) : _ === "DEFINE_MANY" && (n[i] = g(n[i], s))
                                } else n[i] = s
                            }
                        }
                }
            }

            function p(e, t) {
                if (t)
                    for (var n in t) {
                        var r = t[n];
                        if (Object.prototype.hasOwnProperty.call(t, n)) {
                            var o = n in a,
                                i = n in e;
                            e[n] = r
                        }
                    }
            }

            function _(e, t) {
                for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
                return e
            }

            function f(e, t) {
                return function() {
                    var n = e.apply(this, arguments),
                        r = t.apply(this, arguments);
                    if (n == null) return r;
                    if (r == null) return n;
                    var o = {};
                    return _(o, n), _(o, r), o
                }
            }

            function g(e, t) {
                return function() {
                    e.apply(this, arguments), t.apply(this, arguments)
                }
            }

            function h(e, t) {
                var n = t.bind(e);
                return n
            }

            function y(e) {
                for (var t = e.__reactAutoBindPairs, n = 0; n < t.length; n += 2) {
                    var r = t[n],
                        o = t[n + 1];
                    e[r] = h(e, o)
                }
            }
            var C = {
                    componentDidMount: function() {
                        this.__isMounted = !0
                    }
                },
                b = {
                    componentWillUnmount: function() {
                        this.__isMounted = !1
                    }
                },
                v = {
                    replaceState: function(t, n) {
                        this.updater.enqueueReplaceState(this, t, n)
                    },
                    isMounted: function() {
                        return !!this.__isMounted
                    }
                },
                S = function() {};
            s(S.prototype, t.prototype, v);

            function R(t) {
                var n = function(e, t, n) {
                    this.__reactAutoBindPairs.length && y(this), this.props = e, this.context = t, this.refs = u, this.updater = n || r, this.state = null;
                    var o = this.getInitialState ? this.getInitialState() : null;
                    this.state = o
                };
                n.prototype = new S, n.prototype.constructor = n, n.prototype.__reactAutoBindPairs = [], e.forEach(m.bind(null, n)), m(n, C), m(n, t), m(n, b), n.getDefaultProps && (n.defaultProps = n.getDefaultProps());
                for (var a in o) n.prototype[a] || (n.prototype[a] = null);
                return n
            }
            return R
        },
        _ = new l.Component().updater,
        f = p(l.Component, l.isValidElement, _);
    i._assign = s, i.emptyObject = u, i.factory = p, i.reactNoopUpdateQueue = _, i.createClass = f
}), null)