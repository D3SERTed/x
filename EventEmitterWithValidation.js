__d("EventEmitterWithValidation", ["BaseEventEmitter"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function(e) {
        function t(t, n) {
            var r;
            return r = e.call(this) || this, r.$EventEmitterWithValidation1 = Object.keys(t), r.$EventEmitterWithValidation2 = !!n, r
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.emit = function(n) {
            if (this.$EventEmitterWithValidation1.indexOf(n) === -1) {
                if (this.$EventEmitterWithValidation2) return;
                throw new TypeError(l(n, this.$EventEmitterWithValidation1))
            }
            return e.prototype.emit.apply(this, arguments)
        }, t
    })(n("BaseEventEmitter"));

    function l(e, t) {
        var n = 'Unknown event type "' + e + '". ';
        return n += "Known event types: " + t.join(", ") + ".", n
    }
    a.exports = e
}), null)