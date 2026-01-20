__d("MWSimpleWorkQueue", ["FBLogger", "Promise", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        first: null,
        last: null
    };

    function u(t) {
        return new(e || (e = n("Promise")))(function(o, a) {
            var i = function() {
                var i = new(e || (e = n("Promise")))(function(e, t) {
                    window.setTimeout(function() {
                        t(r("err")("Work item timed out after 30 seconds"))
                    }, 3e4)
                });
                return e.race([t(), i]).then(o, a)
            };
            if (s.first === null || s.last == null) s.first = s.last = {
                next: null,
                value: i
            }, c();
            else {
                var l = s.last;
                l.next = {
                    next: null,
                    value: i
                }, s.last = l.next
            }
        })
    }

    function c() {
        if (s.first !== null) {
            var e = s.first;
            if (e != null) {
                var t = function() {
                    if (s.first = e.next, s.first == null) {
                        s.last = null;
                        return
                    }
                    c()
                };
                e.value().then(function() {
                    t()
                }).catch(function(e) {
                    r("FBLogger")("messenger_web").catching(e).mustfix("Error in MWSimpleWorkQueue"), t()
                })
            }
        }
    }
    l.queueWork = u
}), 98)