__d("StaticContainer.react", ["react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = (function(e) {
            function t() {
                return e.apply(this, arguments) || this
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.shouldComponentUpdate = function(t) {
                return !!t.shouldUpdate
            }, n.render = function() {
                var e = this.props.children;
                return e === null || e === !1 ? null : s.Children.only(e)
            }, t
        })(s.Component);
    l.default = u
}), 98)