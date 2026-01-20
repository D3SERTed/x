__d("PolarisTextInput.react", ["cx", "getTextDirection", "joinClasses", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["className", "type", "value"],
        u, c = u || (u = o("react")),
        d = (function(t) {
            function n() {
                for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return e = t.call.apply(t, [this].concat(r)) || this, e.$1 = c.createRef(), babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(n, t);
            var o = n.prototype;
            return o.blur = function() {
                this.$1.current != null && this.$1.current.blur()
            }, o.focus = function() {
                this.$1.current != null && this.$1.current.focus()
            }, o.select = function() {
                this.$1.current != null && this.$1.current.select()
            }, o.render = function() {
                var t, n = this.props,
                    o = n.className,
                    a = n.type,
                    i = n.value,
                    l = babelHelpers.objectWithoutPropertiesLoose(n, e),
                    s = r("joinClasses")(o, "_ac4d", "_ap35"),
                    u = a === "text" ? r("getTextDirection")((t = i == null ? void 0 : i.toString()) != null ? t : "") : void 0;
                return c.jsx("input", babelHelpers.extends({}, l, {
                    className: s,
                    dir: u,
                    ref: this.$1,
                    type: a,
                    value: i
                }))
            }, n
        })(c.Component);
    d.defaultProps = {
        type: "text"
    }, l.default = d
}), 98)