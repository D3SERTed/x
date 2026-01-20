__d("ES5FunctionPrototype", [], function(e, t, n, r, o, a) {
    e = {
        bind: function(t) {
            if (typeof this != "function") throw new TypeError("Bind must be called on a function");
            var e = this,
                n = Array.prototype.slice.call(arguments, 1);

            function r() {
                return e.apply(t, n.concat(Array.prototype.slice.call(arguments)))
            }
            return r.displayName = "bound:" + (e.displayName || e.name || "(?)"), r.toString = function() {
                return "bound: " + e
            }, r
        }
    }, t = e, a.default = t
}, 66)