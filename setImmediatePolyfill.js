__d("setImmediatePolyfill", ["invariant", "ImmediateImplementation", "PromiseUsePolyfillSetImmediateGK"], (function(t, n, r, o, a, i, l) {
    var e = t.setImmediate;
    if (n("PromiseUsePolyfillSetImmediateGK").www_always_use_polyfill_setimmediate || !e) {
        var s = n("ImmediateImplementation");
        e = s.setImmediate
    }

    function u(t) {
        typeof t == "function" || l(0, 5912);
        for (var n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) r[o - 1] = arguments[o];
        return e.apply(void 0, [t].concat(r))
    }
    a.exports = u
}), null)