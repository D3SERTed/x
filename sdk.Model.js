__d("sdk.Model", ["ObservableMixin", "Type"], function(e, t, n, r, o, a, i) {
    "use strict";
    e = n("Type").extend({
        constructor: function(t) {
            this.parent();
            var e = {},
                n = this;
            Object.keys(t).forEach(function(r) {
                e[r] = t[r], n["set" + r] = function(t) {
                    return t === e[r] || (e[r] = t, n.inform(r + ".change", t)), n
                }, n["get" + r] = function() {
                    return e[r]
                }
            })
        }
    }, n("ObservableMixin")), t = e, i.default = t
}, 98)