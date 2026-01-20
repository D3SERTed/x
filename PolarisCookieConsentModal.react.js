__d("PolarisCookieConsentModal.react", ["cx", "IGCoreDialog.react", "IGCoreModal.react", "IGDSBox.react", "IGDSMoreHorizontalPanoOutlineIcon.react", "IGDSTextVariants.react", "PolarisCookieConsentStrings", "PolarisIGCoreButton.react", "PolarisIGCoreModalHeader.react", "PolarisLanguageSwitcher.react", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.padding,
            r = n === void 0 ? !0 : n,
            a = r ? "_abdb" : "_al04",
            i;
        return t[0] !== a ? (i = u.jsx("div", {
            className: a
        }), t[0] = a, t[1] = i) : i = t[1], i
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            r = e.handleScroll,
            a;
        t[0] !== r ? (a = r ? function(e) {
            return r(e.target)
        } : null, t[0] = r, t[1] = a) : a = t[1];
        var i;
        return t[2] !== n || t[3] !== a ? (i = u.jsx("div", {
            className: "_abdc",
            onScroll: a,
            children: n
        }), t[2] = n, t[3] = a, t[4] = i) : i = t[4], i
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(13),
            n = e.listItems,
            a = e.paragraph,
            i = e.smallSpacing,
            l = e.title,
            s = a === void 0 ? null : a,
            c = i === void 0 ? !0 : i,
            d = l === void 0 ? null : l,
            m = c ? 2 : 4,
            p;
        t[0] !== d ? (p = d != null && u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            children: d
        }), t[0] = d, t[1] = p) : p = t[1];
        var _;
        t[2] !== m || t[3] !== s ? (_ = s != null && u.jsx(r("IGDSBox.react"), {
            marginTop: m,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                children: s
            })
        }), t[2] = m, t[3] = s, t[4] = _) : _ = t[4];
        var f;
        t[5] !== n || t[6] !== c ? (f = u.jsx(C.List, {
            listItems: n,
            smallSpacing: c
        }), t[5] = n, t[6] = c, t[7] = f) : f = t[7];
        var g;
        return t[8] !== m || t[9] !== p || t[10] !== _ || t[11] !== f ? (g = u.jsxs(r("IGDSBox.react"), {
            marginTop: m,
            position: "relative",
            width: "100%",
            children: [p, _, f]
        }), t[8] = m, t[9] = p, t[10] = _, t[11] = f, t[12] = g) : g = t[12], g
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.largePadding,
            a = e.paragraphs,
            i = n === void 0 ? !1 : n,
            l;
        if (t[0] !== i || t[1] !== a) {
            var s;
            t[3] !== i ? (s = function(t, n) {
                return u.jsx(r("IGDSBox.react"), {
                    marginTop: i ? 6 : 4,
                    position: "relative",
                    children: u.jsx("div", {
                        className: "_abdd",
                        children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            children: t
                        })
                    })
                }, n)
            }, t[3] = i, t[4] = s) : s = t[4], l = a.map(s), t[0] = i, t[1] = a, t[2] = l
        } else l = t[2];
        return l
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.primaryButton,
            a = e.primaryFirst,
            i = e.secondaryButton,
            l = a === void 0 ? !1 : a,
            s;
        return t[0] !== n || t[1] !== l || t[2] !== i ? (s = o("PolarisUA").isMobile() ? u.jsxs(u.Fragment, {
            children: [u.jsx(C.Divider, {
                padding: !1
            }), u.jsxs(r("IGDSBox.react"), {
                marginBottom: 4,
                marginTop: 4,
                position: "relative",
                children: [u.jsx(r("IGDSBox.react"), {
                    marginBottom: 2,
                    position: "relative",
                    children: l ? n : i
                }), l ? i : n]
            })]
        }) : u.jsxs(u.Fragment, {
            children: [l ? n : i, l ? i : n]
        }), t[0] = n, t[1] = l, t[2] = i, t[3] = s) : s = t[3], s
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            a = e.disabled,
            i = e.onClick,
            l = e.primary,
            s = a === void 0 ? !1 : a,
            c = l === void 0 ? !1 : l,
            d;
        return t[0] !== n || t[1] !== s || t[2] !== i || t[3] !== c ? (d = o("PolarisUA").isMobile() ? u.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreButton.react"), {
                color: c ? "ig-primary-button" : "ig-secondary-button",
                disabled: s,
                fullWidth: !0,
                large: !0,
                onClick: i,
                children: n
            })
        }) : u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            color: c ? "ig-primary-button" : "ig-secondary-button",
            disabled: s,
            onClick: i,
            children: n
        }), t[0] = n, t[1] = s, t[2] = i, t[3] = c, t[4] = d) : d = t[4], d
    }

    function g() {
        var e = o("react-compiler-runtime").c(1),
            t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = u.jsx(r("IGDSBox.react"), {
            alignItems: "end",
            paddingX: 4,
            position: "relative",
            children: u.jsx(r("PolarisLanguageSwitcher.react"), {
                useCurrentLanguageLabel: !1,
                useQueryParam: !0,
                children: u.jsx(r("IGDSMoreHorizontalPanoOutlineIcon.react"), {
                    alt: o("PolarisCookieConsentStrings").LANGUAGE_ALT_TEXT
                })
            })
        }), e[0] = t) : t = e[0], t
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.listItems,
            r = e.smallSpacing,
            a = r === void 0 ? !1 : r,
            i = "_akzy",
            l;
        if (t[0] !== n || t[1] !== a) {
            var s;
            t[3] !== a ? (s = function(t, n) {
                return u.jsx("li", {
                    className: a ? "_ak_s" : "_akzz",
                    children: t
                }, n)
            }, t[3] = a, t[4] = s) : s = t[4], l = n.map(s), t[0] = n, t[1] = a, t[2] = l
        } else l = t[2];
        var c;
        return t[5] !== l ? (c = u.jsx("ul", {
            className: i,
            children: l
        }), t[5] = l, t[6] = c) : c = t[6], c
    }

    function y(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.children,
            a = e.onClose,
            i = e.title,
            l;
        t[0] !== a || t[1] !== i ? (l = u.jsx(r("PolarisIGCoreModalHeader.react"), {
            onClose: a,
            children: i
        }), t[0] = a, t[1] = i, t[2] = l) : l = t[2];
        var s;
        t[3] !== n ? (s = u.jsx("div", {
            className: "_alt9",
            children: n
        }), t[3] = n, t[4] = s) : s = t[4];
        var c;
        return t[5] !== a || t[6] !== l || t[7] !== s ? (c = u.jsxs(r("IGCoreModal.react"), {
            disablePopInAnimation: !0,
            isCriticalToPrivacyControls: !0,
            isMobileFullScreen: !1,
            onClose: a,
            size: "large",
            children: [l, s]
        }), t[5] = a, t[6] = l, t[7] = s, t[8] = c) : c = t[8], c
    }
    var C = function() {};
    C.Divider = c, C.Body = d, C.SecondarySection = m, C.ParagraphGroup = p, C.ButtonGroup = _, C.CTAButton = f, C.Menu = g, C.List = h, C.LearnMoreModal = y, l.default = C
}), 98)