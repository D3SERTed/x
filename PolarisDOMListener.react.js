__d("PolarisDOMListener.react", ["CometEventListener", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["event", "handler", "target"],
        s, u = s || (s = o("react")),
        c = (function(t) {
            function n() {
                for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return e = t.call.apply(t, [this].concat(r)) || this, e.$1 = null, babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(n, t);
            var o = n.prototype;
            return o.componentDidMount = function() {
                this.$2()
            }, o.componentDidUpdate = function() {
                this.$3(), this.$2()
            }, o.componentWillUnmount = function() {
                this.$3()
            }, o.$2 = function() {
                var t = this.props,
                    n = t.event,
                    o = t.handler,
                    a = t.target,
                    i = babelHelpers.objectWithoutPropertiesLoose(t, e);
                a && (this.$1 = r("CometEventListener").addListenerWithOptions(a, n, o, i))
            }, o.$3 = function() {
                this.$1 && (this.$1.remove(), this.$1 = null)
            }, o.render = function() {
                return null
            }, n
        })(u.PureComponent);
    l.default = c
}), 98)