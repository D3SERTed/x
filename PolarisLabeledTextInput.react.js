__d("PolarisLabeledTextInput.react", ["cx", "PolarisTextInput.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["isInputFocused", "isRedesignedSignupFieldInput", "onInput", "placeholder", "slimTextInputCol"],
        u, c = u || (u = o("react")),
        d = (function(t) {
            function n(e) {
                var n;
                return n = t.call(this) || this, n.$4 = function(e) {
                    var t = e.currentTarget;
                    n.$3(t.value), n.props.onInput && n.props.onInput(e)
                }, n.state = {
                    hasContent: !!e.value
                }, n
            }
            babelHelpers.inheritsLoose(n, t), n.getDerivedStateFromProps = function(t, r) {
                return n.$2(t.value || "", r)
            }, n.$2 = function(t, n) {
                return t.length > 0 && !n.hasContent ? {
                    hasContent: !0
                } : t.length === 0 ? {
                    hasContent: !1
                } : null
            };
            var o = n.prototype;
            return o.$3 = function(t) {
                var e = n.$2(t, this.state);
                e !== null && this.setState(e)
            }, o.$5 = function() {
                return this.props.id != null ? this.props.id : void 0
            }, o.blur = function() {
                this.$1 && this.$1.blur()
            }, o.focus = function() {
                this.$1 && this.$1.focus()
            }, o.select = function() {
                this.$1 && this.$1.select()
            }, o.render = function() {
                var t = this,
                    n = this.props,
                    o = n.isInputFocused,
                    a = n.isRedesignedSignupFieldInput,
                    i = n.onInput,
                    l = n.placeholder,
                    s = n.slimTextInputCol,
                    u = babelHelpers.objectWithoutPropertiesLoose(n, e);
                return c.jsxs("label", {
                    className: "_aa48" + (this.state.hasContent || o ? " _aa49" : "") + (a ? " _aues" : ""),
                    htmlFor: this.$5(),
                    children: [c.jsx("span", {
                        className: "_aa4a",
                        children: l
                    }), c.jsx(r("PolarisTextInput.react"), babelHelpers.extends({}, u, {
                        className: "_aa4b" + (s ? " _add6" : "") + (a ? " _auet" : ""),
                        id: this.$5(),
                        onInput: this.$4,
                        ref: function(n) {
                            return t.$1 = n
                        }
                    }))]
                })
            }, n
        })(c.Component);
    l.default = d
}), 98)