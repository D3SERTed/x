__d("polarisWithRemountOnChange", ["polarisGetDisplayName", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["innerRef"],
        s, u = s || (s = o("react"));

    function c(t) {
        return function(o) {
            var n;
            return n = (function(n) {
                function r() {
                    for (var e, t = arguments.length, r = new Array(t), o = 0; o < t; o++) r[o] = arguments[o];
                    return e = n.call.apply(n, [this].concat(r)) || this, e.state = {
                        keyId: 0
                    }, babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
                }
                babelHelpers.inheritsLoose(r, n);
                var a = r.prototype;
                return a.getPassedProps = function(n) {
                    var t = n.innerRef,
                        r = babelHelpers.objectWithoutPropertiesLoose(n, e);
                    return r
                }, a.componentDidUpdate = function(n, r) {
                    r.keyId === this.state.keyId && t(this.getPassedProps(this.props), this.getPassedProps(n)) && this.setState(function(e) {
                        var t = e.keyId;
                        return {
                            keyId: t + 1
                        }
                    })
                }, a.render = function() {
                    var e = this.props.innerRef,
                        t = this.getPassedProps(this.props);
                    return u.jsx(o, babelHelpers.extends({
                        ref: e
                    }, t), this.state.keyId)
                }, r
            })(u.Component), n.displayName = "withRemountOnChange(" + r("polarisGetDisplayName")(o) + ")", n
        }
    }
    l.default = c
}), 98)