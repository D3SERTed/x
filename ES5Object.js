__d("ES5Object", [], function(e, t, n, r, o, a) {
    var i = {}.hasOwnProperty;
    e = {
        create: function(t) {
            var e = typeof t;
            if (e != "object" && e != "function") throw new TypeError("Object prototype may only be a Object or null");
            return l.prototype = t, new l
        },
        keys: function(t) {
            var e = typeof t;
            if (e != "object" && e != "function" || t === null) throw new TypeError("Object.keys called on non-object");
            e = [];
            for (var n in t) i.call(t, n) && e.push(n);
            return e
        },
        freeze: function(t) {
            return t
        },
        isFrozen: function() {
            return !1
        },
        seal: function(t) {
            return t
        }
    };

    function l() {}
    t = e, a.default = t
}, 66)