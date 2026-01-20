__d("tweetnacl-auth-1.0.1", ["tweetnacl-1.0.3"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = n("tweetnacl-1.0.3"),
        l = {},
        s = {
            exports: l
        };

    function u() {
        (function(t, n) {
            typeof s != "undefined" && s.exports ? s.exports = n(e()) : t.nacl.auth = n(t.nacl)
        })(this, function(e) {
            if (!e) throw new Error("tweetnacl not loaded");
            var t = 128,
                n = 64;

            function r(r, o) {
                var a = new Uint8Array(t + Math.max(n, r.length)),
                    i, l;
                for (o.length > t && (o = e.hash(o)), i = 0; i < t; i++) a[i] = 54;
                for (i = 0; i < o.length; i++) a[i] ^= o[i];
                for (a.set(r, t), l = e.hash(a.subarray(0, t + r.length)), i = 0; i < t; i++) a[i] = 92;
                for (i = 0; i < o.length; i++) a[i] ^= o[i];
                return a.set(l, t), e.hash(a.subarray(0, t + l.length))
            }

            function o(e, t) {
                var n = new Uint8Array(32);
                return n.set(r(e, t).subarray(0, 32)), n
            }
            return o.full = function(e, t) {
                return r(e, t)
            }, o.authLength = 32, o.authFullLength = 64, o.keyLength = 32, o
        })
    }
    var c = !1;

    function d() {
        return c || (c = !0, u()), s.exports
    }

    function m(e) {
        switch (e) {
            case void 0:
                return d()
        }
    }
    a.exports = m
}), null)