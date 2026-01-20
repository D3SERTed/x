__d("PolarisTransition.react", ["keyMirror", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("keyMirror")({
            ENTERED: null,
            ENTERING: null,
            EXITED: null,
            EXITING: null
        }),
        c = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    status: t.props.in && !t.props.appear ? u.ENTERED : u.EXITED
                }, t.$6 = function() {
                    t.$1 = null, t.$3(u.ENTERED)
                }, t.$8 = function() {
                    t.$2 = null, t.$3(u.EXITED)
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentDidMount = function() {
                this.props.in && this.props.appear && this.$3(u.ENTERING)
            }, n.componentDidUpdate = function(t, n) {
                var e = this.$4(this.state.status, t.in, this.props.in);
                this.state.status !== e && this.$3(e)
            }, n.componentWillUnmount = function() {
                this.$1 != null && window.clearTimeout(this.$1), this.$2 != null && window.clearTimeout(this.$2)
            }, n.$4 = function(t, n, r) {
                return n && !r && (t === u.ENTERING || t === u.ENTERED) ? u.EXITING : !n && r && (t === u.EXITING || t === u.EXITED) ? u.ENTERING : t
            }, n.$5 = function() {
                this.$1 == null && (this.$1 = window.setTimeout(this.$6, this.props.timeout), this.$2 != null && (window.clearTimeout(this.$2), this.$2 = null))
            }, n.$7 = function() {
                this.$2 == null && (this.$2 = window.setTimeout(this.$8, this.props.timeout), this.$1 != null && (window.clearTimeout(this.$1), this.$1 = null))
            }, n.$3 = function(t) {
                var e = this;
                this.state.status !== t && this.setState({
                    status: t
                }, function() {
                    switch (t) {
                        case u.ENTERING:
                            e.$5(), e.props.onEntering();
                            break;
                        case u.ENTERED:
                            e.props.onEntered();
                            break;
                        case u.EXITING:
                            e.$7(), e.props.onExiting();
                            break;
                        case u.EXITED:
                            e.props.onExited();
                            break;
                        default:
                            break
                    }
                })
            }, n.render = function() {
                var e = this.props.children;
                return typeof e == "function" ? e(this.state.status) : s.Children.only(e)
            }, t
        })(s.Component);
    c.defaultProps = {
        appear: !1,
        in: !0,
        onEntered: function() {},
        onEntering: function() {},
        onExited: function() {},
        onExiting: function() {},
        timeout: 300
    }, l.TRANSITION_STATUS = u, l.Transition = c
}), 98)