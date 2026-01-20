__d("igWrapNetworkObservable", ["justknobx", "relay-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return function(t) {
            return o("relay-runtime").Observable.create(function(n) {
                return t.subscribe({
                    complete: n.complete,
                    error: (function(e) {
                        function t(t) {
                            return e.apply(this, arguments)
                        }
                        return t.toString = function() {
                            return e.toString()
                        }, t
                    })(function(t) {
                        return r("justknobx")._("1413") && e(t), n.error(t)
                    }),
                    next: function(t) {
                        n.next(t)
                    }
                })
            })
        }
    }
    l.default = e
}), 98)