__d("WAPromiseManagement", ["WAPromiseCallSync"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = null,
            n = function() {
                return t || (t = o("WAPromiseCallSync").promiseCallSync(e).finally(function() {
                    t = null
                })), t
            };
        return n.isPending = function() {
            return !!t
        }, n
    }

    function s(e, t) {
        var n = new Map;
        return function(r) {
            var o = e(r),
                a = n.get(o);
            if (a) return a;
            var i;
            try {
                i = Promise.resolve(t(r))
            } catch (e) {
                i = Promise.reject(e)
            }
            var l = i.finally(function() {
                return void n.delete(o)
            });
            return n.set(o, l), l
        }
    }
    var u = new Set;

    function c(e) {
        u.add(e), e.finally(function() {
            u.delete(e)
        })
    }
    l.nullaryCacheWhilePending = e, l.cacheWhilePending = s, l.preventGarbageCollection = c
}), 98)