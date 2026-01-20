__d("ES6Number", [], function(e, t, n, r, o, a) {
    e = Math.pow(2, -52), t = Math.pow(2, 53) - 1, n = -1 * t, r = {
        isFinite: (function(e) {
            function t(t) {
                return e.apply(this, arguments)
            }
            return t.toString = function() {
                return e.toString()
            }, t
        })(function(e) {
            return typeof e == "number" && isFinite(e)
        }),
        isNaN: (function(e) {
            function t(t) {
                return e.apply(this, arguments)
            }
            return t.toString = function() {
                return e.toString()
            }, t
        })(function(e) {
            return typeof e == "number" && isNaN(e)
        }),
        isInteger: function(t) {
            return this.isFinite(t) && Math.floor(t) === t
        },
        isSafeInteger: function(t) {
            return this.isFinite(t) && t >= this.MIN_SAFE_INTEGER && t <= this.MAX_SAFE_INTEGER && Math.floor(t) === t
        },
        EPSILON: e,
        MAX_SAFE_INTEGER: t,
        MIN_SAFE_INTEGER: n
    }, o = r, a.default = o
}, 66)