__d("EmptyStream", ["Promise"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = {
            amendWithoutAck: function(t) {},
            amendWithAck: function(r) {
                return new(e || (e = n("Promise")))(function() {
                    return !1
                })
            },
            cancel: function() {},
            start: function() {
                return new(e || (e = n("Promise")))(function() {
                    return null
                })
            }
        },
        s = l;
    i.default = s
}), 66)