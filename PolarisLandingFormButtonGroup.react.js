__d("PolarisLandingFormButtonGroup.react", ["IGDSBox.react", "IGDSText.react", "PolarisAuthStrings", "PolarisIGCoreButton.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            brandForwardPrimaryButtonContainer: {
                paddingTop: "xexx8yu",
                paddingInlineEnd: "x64bnmy",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x13jy36j",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.button,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
            __className: "x5yr21d"
        }, t[0] = a) : a = t[0];
        var i;
        t[1] !== n.label ? (i = s.jsx(r("IGDSText.react"), {
            color: "primaryButton",
            weight: "semibold",
            children: n.label
        }), t[1] = n.label, t[2] = i) : i = t[2];
        var l;
        return t[3] !== n.onClick || t[4] !== i ? (l = s.jsx(r("PolarisIGCoreButton.react"), {
            borderless: !0,
            dangerouslySetClassName: a,
            "data-testid": void 0,
            onClick: n.onClick,
            children: i
        }), t[3] = n.onClick, t[4] = i, t[5] = l) : l = t[5], l
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.buttonEnd,
            a = e.buttonStart,
            i;
        t[0] !== a ? (i = a && s.jsx(c, {
            button: a
        }), t[0] = a, t[1] = i) : i = t[1];
        var l;
        t[2] !== n || t[3] !== a ? (l = a && n && s.jsx(r("IGDSBox.react"), {
            display: "inlineBlock",
            marginEnd: 1,
            marginStart: 1,
            position: "relative",
            children: s.jsx(r("IGDSText.react"), {
                color: "secondaryText",
                children: o("PolarisAuthStrings").OR
            })
        }), t[2] = n, t[3] = a, t[4] = l) : l = t[4];
        var u;
        t[5] !== n ? (u = n && s.jsx(c, {
            button: n
        }), t[5] = n, t[6] = u) : u = t[6];
        var d;
        return t[7] !== i || t[8] !== l || t[9] !== u ? (d = s.jsxs(r("IGDSBox.react"), {
            alignSelf: "center",
            display: "inlineBlock",
            marginTop: 5,
            position: "relative",
            children: [i, l, u]
        }), t[7] = i, t[8] = l, t[9] = u, t[10] = d) : d = t[10], d
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.fullWidth,
            a = e.primaryButton,
            i = n === void 0 ? !1 : n,
            l;
        t[0] !== a.label ? (l = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            display: "flex",
            justifyContent: "center",
            position: "relative",
            children: a.label
        }), t[0] = a.label, t[1] = l) : l = t[1];
        var u;
        return t[2] !== i || t[3] !== a.onClick || t[4] !== l ? (u = s.jsx(r("PolarisIGCoreButton.react"), {
            fullWidth: i,
            large: !0,
            onClick: a.onClick,
            children: l
        }), t[2] = i, t[3] = a.onClick, t[4] = l, t[5] = u) : u = t[5], u
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.isBrandForwardStyle,
            a = e.primaryButton,
            i = e.secondaryButtonEnd,
            l = e.secondaryButtonStart,
            c = n === void 0 ? !1 : n,
            p = c && u.brandForwardPrimaryButtonContainer,
            _;
        t[0] !== c || t[1] !== a ? (_ = c ? s.jsx("div", {
            className: "x1wmp3kr x15b4ht x11g16fi xkyum4 x6ikm8r x10wlt62",
            children: s.jsx(m, {
                fullWidth: !0,
                primaryButton: a
            })
        }) : s.jsx(m, {
            primaryButton: a
        }), t[0] = c, t[1] = a, t[2] = _) : _ = t[2];
        var f;
        t[3] !== p || t[4] !== _ ? (f = s.jsx(r("IGDSBox.react"), {
            marginEnd: 10,
            marginStart: 10,
            marginTop: 4,
            position: "relative",
            xstyle: p,
            children: _
        }), t[3] = p, t[4] = _, t[5] = f) : f = t[5];
        var g;
        t[6] !== i || t[7] !== l ? (g = s.jsx(d, {
            buttonEnd: i,
            buttonStart: l
        }), t[6] = i, t[7] = l, t[8] = g) : g = t[8];
        var h;
        return t[9] !== f || t[10] !== g ? (h = s.jsxs(s.Fragment, {
            children: [f, g]
        }), t[9] = f, t[10] = g, t[11] = h) : h = t[11], h
    }
    l.default = p
}), 98)