__d("PolarisAcceptTermsOfUseBody.react", ["IGDSBox.react", "IGDSCheckbox.react", "IGDSDivider.react", "IGDSListItem.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAuthStrings", "PolarisExternalLink.react", "PolarisGenericStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useState,
        m = "https://help.instagram.com/581066165581870",
        p = "https://help.instagram.com/519522125107875",
        _ = "https://help.instagram.com/626057554667531",
        f = new Map([
            [o("PolarisAuthStrings").TERMS_OF_USE_REQUIRED, m],
            [o("PolarisAuthStrings").DATA_POLICY_REQUIRED, p],
            [o("PolarisAuthStrings").LOCATION_BASED_FEATURES_REQUIRED, _]
        ]);

    function g(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.onToggle,
            a = e.selected,
            i = e.subtitleHref,
            l = e.title,
            u;
        t[0] !== n || t[1] !== a ? (u = s.jsx(r("IGDSCheckbox.react"), {
            checkboxShape: "circle",
            isChecked: a,
            name: "acceptTermsCheckbox",
            onChange: n
        }), t[0] = n, t[1] = a, t[2] = u) : u = t[2];
        var c;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "primaryButton",
            children: o("PolarisGenericStrings").LEARN_MORE
        }), t[3] = c) : c = t[3];
        var d;
        t[4] !== i ? (d = s.jsx(r("IGDSBox.react"), {
            marginBottom: 1,
            children: s.jsx(r("PolarisExternalLink.react"), {
                href: i,
                children: c
            })
        }), t[4] = i, t[5] = d) : d = t[5];
        var m;
        t[6] !== l ? (m = s.jsx(r("IGDSBox.react"), {
            marginTop: 3,
            children: s.jsx(r("IGDSText.react"), {
                maxLines: 1,
                zeroMargin: !0,
                children: l
            })
        }), t[6] = l, t[7] = m) : m = t[7];
        var p;
        return t[8] !== u || t[9] !== d || t[10] !== m ? (p = s.jsx(r("IGDSListItem.react"), {
            addOnEnd: u,
            paddingX: 0,
            paddingY: 0,
            subtitle: d,
            title: m
        }), t[8] = u, t[9] = d, t[10] = m, t[11] = p) : p = t[11], p
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(19),
            n = e.onAcceptAllTermsChange,
            a = f.size,
            i = d(!1),
            l = i[0],
            u = i[1],
            m;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (m = new Set, t[0] = m) : m = t[0];
        var p = d(m),
            _ = p[0],
            h = p[1],
            y;
        t[1] !== l ? (y = function() {
            h(l ? new Set : new Set(f.keys())), u(!l)
        }, t[1] = l, t[2] = y) : y = t[2];
        var C = y,
            b, v;
        t[3] !== l || t[4] !== n ? (b = function() {
            n(l)
        }, v = [l, n], t[3] = l, t[4] = n, t[5] = b, t[6] = v) : (b = t[5], v = t[6]), c(b, v);
        var S;
        t[7] !== C || t[8] !== l ? (S = s.jsx(r("IGDSCheckbox.react"), {
            checkboxShape: "circle",
            isChecked: l,
            name: "acceptAllTermsCheckbox",
            onChange: C
        }), t[7] = C, t[8] = l, t[9] = S) : S = t[9];
        var R;
        t[10] === Symbol.for("react.memo_cache_sentinel") ? (R = s.jsx(r("IGDSBox.react"), {
            paddingY: 4,
            children: s.jsx(r("IGDSText.react"), {
                maxLines: 1,
                children: o("PolarisAuthStrings").agreeToAllTermsText(a)
            })
        }), t[10] = R) : R = t[10];
        var L;
        t[11] !== S ? (L = s.jsx(r("IGDSListItem.react"), {
            addOnEnd: S,
            paddingX: 0,
            paddingY: 0,
            title: R
        }), t[11] = S, t[12] = L) : L = t[12];
        var E;
        t[13] === Symbol.for("react.memo_cache_sentinel") ? (E = s.jsx(r("IGDSDivider.react"), {}), t[13] = E) : E = t[13];
        var k;
        t[14] !== _ ? (k = Array.from(f.entries()).map(function(e) {
            var t = e[0],
                n = e[1],
                r = _.has(t);
            return s.jsx(g, {
                onToggle: function() {
                    var e = new Set(_);
                    r ? e.delete(t) : e.add(t), h(e), u(e.size === a)
                },
                selected: r,
                subtitleHref: n,
                title: t
            }, t.toString())
        }), t[14] = _, t[15] = k) : k = t[15];
        var I;
        return t[16] !== L || t[17] !== k ? (I = s.jsxs(r("IGDSBox.react"), {
            width: "100%",
            children: [L, E, k]
        }), t[16] = L, t[17] = k, t[18] = I) : I = t[18], I
    }
    l.default = h
}), 98)