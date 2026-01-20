__d("PolarisMultiSignupEmailSuggestionDialog.react", ["fbt", "IGCoreDialog.react", "PolarisRegistrationLogger", "memoizeStringOnly", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = (function(e) {
            function t() {
                for (var t, n = arguments.length, a = new Array(n), i = 0; i < n; i++) a[i] = arguments[i];
                return t = e.call.apply(e, [this].concat(a)) || this, t.handleSuggestionClick = function(e) {
                    e === t.props.emailSuggestion ? o("PolarisRegistrationLogger").logRegistrationEvent({
                        contactpoint: e,
                        contactpoint_type: "email",
                        event_name: "typo_fix_accept"
                    }) : o("PolarisRegistrationLogger").logRegistrationEvent({
                        contactpoint: e,
                        contactpoint_type: "email",
                        event_name: "typo_fix_skip"
                    }), t.props.onSelection(e)
                }, t.$1 = r("memoizeStringOnly")(function(e) {
                    return t.handleSuggestionClick.bind(babelHelpers.assertThisInitialized(t), e)
                }), babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.getEmailDomain = function(t) {
                return t.split("@")[1]
            }, n.render = function() {
                var e = this.props,
                    t = e.emailSuggestion,
                    n = e.originalEmail;
                return u.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
                    body: s._( /*BTDS*/ "It looks like you misspelled your email address. Did you mean to use {filled email domain} ?", [s._param("filled email domain", u.jsx("span", {
                        className: "x972fbf x10w94by x1qhh985 x14e42zd xln7xf2 xk390pu xl7tqy7 xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf",
                        children: "@" + this.getEmailDomain(n)
                    }))]),
                    onModalClose: this.props.onClose,
                    title: s._( /*BTDS*/ "Typo?"),
                    children: [u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                        color: "ig-primary-button",
                        onClick: this.$1(t),
                        children: s._( /*BTDS*/ "Use {email suggestion} instead", [s._param("email suggestion", "@" + this.getEmailDomain(t))])
                    }), u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                        onClick: this.$1(n),
                        children: s._( /*BTDS*/ "Keep as is")
                    })]
                })
            }, t
        })(u.Component);
    l.default = c
}), 226)