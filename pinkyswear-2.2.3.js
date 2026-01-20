__d("pinkyswear-2.2.3", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        },
        s;

    function u() {
        (function(e, t) {
            typeof s == "function" && s.amd ? s([], t) : typeof l == "object" && l.exports ? l.exports = t() : e.pinkySwear = t()
        })(this, function() {
            var e;

            function t(e) {
                return typeof e == "function"
            }

            function n(e) {
                return typeof e == "object"
            }

            function r(e) {
                typeof setImmediate != "undefined" ? setImmediate(e) : typeof process != "undefined" && process.nextTick ? process.nextTick(e) : setTimeout(e, 0)
            }
            return function o(a) {
                var i, l = [],
                    s = [],
                    u = function(e, t) {
                        return i == null && e != null && (i = e, l = t, s.length && r(function() {
                            for (var e = 0; e < s.length; e++) s[e]()
                        })), i
                    };
                return u.then = function(u, c) {
                    var d = o(a),
                        m = function() {
                            try {
                                var r = i ? u : c;
                                if (t(r)) {
                                    let o = function(r) {
                                        var a, i = 0;
                                        try {
                                            if (r && (n(r) || t(r)) && t(a = r.then)) {
                                                if (r === d) throw new TypeError;
                                                a.call(r, function() {
                                                    i++ || o.apply(e, arguments)
                                                }, function(e) {
                                                    i++ || d(!1, [e])
                                                })
                                            } else d(!0, arguments)
                                        } catch (e) {
                                            i++ || d(!1, [e])
                                        }
                                    };
                                    o(r.apply(e, l || []))
                                } else d(i, l)
                            } catch (e) {
                                d(!1, [e])
                            }
                        };
                    return i != null ? r(m) : s.push(m), d
                }, a && (u = a(u)), u
            }
        })
    }
    var c = !1;

    function d() {
        return c || (c = !0, u()), l.exports
    }

    function m(e) {
        switch (e) {
            case void 0:
                return d()
        }
    }
    a.exports = m
}), null)