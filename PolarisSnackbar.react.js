__d("PolarisSnackbar.react", ["cx", "CometAccessibilityAnnouncement.react", "PolarisIGCoreButton.react", "joinClasses", "react", "warning"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$1 = function(e) {
                    e.preventDefault(), t.props.onActionClick && t.props.onActionClick(e)
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.render = function() {
                var e = this.props,
                    t = e.actionText,
                    n = e.className,
                    o = e.onActionClick,
                    a = e.text;
                return r("warning")(t != null && o != null || t == null && o == null, "Having action text without a callback, or vice versa, makes no sense"), u.jsxs("div", {
                    className: r("joinClasses")(n, "_abmn"),
                    children: [u.jsxs("div", {
                        className: "_abmo",
                        children: [u.jsx("p", {
                            className: "_abmp",
                            children: a
                        }), u.jsx(r("CometAccessibilityAnnouncement.react"), {
                            children: a
                        })]
                    }), t != null && u.jsx(r("PolarisIGCoreButton.react"), {
                        borderless: !0,
                        color: "ig-primary-button",
                        onClick: this.$1,
                        children: t
                    })]
                })
            }, t
        })(u.Component);
    l.default = c
}), 98)