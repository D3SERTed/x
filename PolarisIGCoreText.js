__d("PolarisIGCoreText", ["cx", "joinClasses", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.breakWord,
            n = e.color,
            r = e.decoration,
            o = e.display,
            a = e.prism_DO_NOT_USE,
            i = a === void 0 ? !1 : a,
            l = e.size,
            s = e.textAlign,
            u = e.weight,
            c = e.zeroMargin,
            d = i === !0,
            m = u === "bold" && (l !== "headline2" || l !== "headline1") && d === !0 ? "semibold" : u;
        return (d ? "" : "_ap3a") + (d ? " _ap3b" : "") + (l === "miniscule" ? " _aacm" : "") + (l === "footnote" ? " _aacn" : "") + (l === "body" ? " _aaco" : "") + (l === "label" ? " _aacp" : "") + (l === "title" ? " _add7" : "") + (l === "headline2" ? " _add8" : "") + (l === "headline1" ? " _add9" : "") + (m === "light" ? " _aact" : "") + (m === "normal" ? " _aacu" : "") + (m === "medium" ? " _aacv" : "") + (m === "semibold" ? " _aacw" : "") + (m === "bold" ? " _adda" : "") + (m === "heavy" ? " _addb" : "") + (n === "ig-primary-text" ? " _aacx" : "") + (n === "ig-secondary-text" ? " _aacy" : "") + (n === "ig-secondary-white-text" ? " _auf0" : "") + (n === "ig-link" ? " _aacz" : "") + (n === "ig-error-or-destructive" ? " _aac-" : "") + (n === "DEPRECATED_green" ? " _aac_" : "") + (n === "ig-primary-button" ? " _aad0" : "") + (n === "ig-tertiary-text" ? " _aad1" : "") + (n === "web-always-black" ? " _aad2" : "") + (n === "web-always-white" ? " _aad3" : "") + (n === "ig-text-on-media" ? " _aad4" : "") + (n === "ig-colors-button-primary-link-text" ? " _atqw" : "") + (r === "line-through" ? " _aad5" : "") + (o === "block" ? " _aad6" : "") + (o === "inline" ? " _aad7" : "") + (o === "preserve" ? " _aad8" : "") + (o === "preserve-wrap" ? " _aad9" : "") + (o === "truncated" ? " _aada" : "") + (s === "center" ? " _aadb" : "") + (s === "left" ? " _aadc" : "") + (s === "right" ? " _aadd" : "") + (c === !0 ? " _aade" : "") + (t === !0 ? " _aadf" : "")
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            Element: "h1",
            size: "headline1",
            weight: "heavy"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            Element: "h2",
            size: "headline2",
            weight: "bold"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            Element: "h3",
            size: "title",
            weight: "normal"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            Element: "h4",
            size: "label",
            weight: "semibold"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            Element: "h5",
            size: "body",
            weight: "semibold"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "label",
            weight: "normal"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "label",
            weight: "bold"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function y(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "body",
            weight: "normal"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function C(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "body",
            weight: "semibold"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function b(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "footnote",
            weight: "normal"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function v(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "footnote",
            weight: "semibold"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function S(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "footnote",
            weight: "normal"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }

    function R(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = u.jsx(L, babelHelpers.extends({
            size: "footnote",
            weight: "semibold"
        }, e)), t[0] = e, t[1] = n) : n = t[1], n
    }
    var L = (function(e) {
        function t() {
            return e.apply(this, arguments) || this
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.render = function() {
            var e, t = this.props.Element != null ? this.props.Element : this.props.display === "inline" ? "span" : "div",
                n = r("joinClasses")(c(this.props), (e = this.props.dangerouslySetClassName) == null ? void 0 : e.__className);
            return u.jsx(t, {
                "aria-label": this.props.accessibilityLabel,
                className: n,
                "data-testid": void 0,
                dir: this.props.dir,
                children: this.props.children
            })
        }, t
    })(u.Component);
    L.defaultProps = {
        color: "ig-primary-text",
        dir: "auto",
        display: "block",
        size: "body",
        textAlign: "inherit",
        weight: "normal"
    }, L.Headline1 = d, L.Headline2 = m, L.Title = p, L.Section = _, L.SectionSmall = f, L.Label = g, L.LabelEmphasized = h, L.Body = y, L.BodyEmphasized = C, L.Footnote = b, L.FootnoteEmphasized = v, L.Body2 = S, L.Body2Emphasized = R, l.default = L
}), 98)