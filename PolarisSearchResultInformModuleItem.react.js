__d("PolarisSearchResultInformModuleItem.react", ["IGDSBox.react", "IGDSButton.react", "IGDSTextVariants.react", "IGNavChain", "InstagramInformModuleButtonClickFalcoEvent", "PolarisNavigationUtils", "PolarisReactRedux.react", "Pressable.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            buttonContainer: {
                width: "xthkip5",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(26),
            n = e.onClick,
            a = e.result,
            i = e.searchedForQuery,
            l = o("PolarisReactRedux.react").useSelector(d),
            c;
        t[0] !== a.action_link || t[1] !== a.category_id || t[2] !== a.category_name || t[3] !== l || t[4] !== i ? (c = function() {
            r("InstagramInformModuleButtonClickFalcoEvent").log(function() {
                var e;
                return {
                    canonical_nav_chain: ((e = r("IGNavChain").getInstance()) == null ? void 0 : e.getNavChainForSend()) || "",
                    category_id: a.category_id,
                    category_name: a.category_name,
                    query_text: i,
                    search_session_id: l
                }
            }), o("PolarisNavigationUtils").openURL(a.action_link)
        }, t[0] = a.action_link, t[1] = a.category_id, t[2] = a.category_name, t[3] = l, t[4] = i, t[5] = c) : c = t[5];
        var m = c,
            p;
        t[6] !== a.title_text ? (p = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 2,
            marginTop: 5,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                children: a.title_text
            })
        }), t[6] = a.title_text, t[7] = p) : p = t[7];
        var _;
        t[8] !== a.body_text ? (_ = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 5,
            marginEnd: 5,
            marginStart: 5,
            marginTop: 1,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: a.body_text
            })
        }), t[8] = a.body_text, t[9] = _) : _ = t[9];
        var f;
        t[10] === Symbol.for("react.memo_cache_sentinel") ? (f = {
            className: "x6s0dn4 x78zum5 xl56j7k"
        }, t[10] = f) : f = t[10];
        var g;
        t[11] !== m || t[12] !== a.action_text ? (g = s.jsx("div", babelHelpers.extends({}, f, {
            children: s.jsx(r("IGDSButton.react"), {
                display: "block",
                label: a.action_text,
                onClick: m,
                xstyle: u.buttonContainer
            })
        })), t[11] = m, t[12] = a.action_text, t[13] = g) : g = t[13];
        var h;
        t[14] === Symbol.for("react.memo_cache_sentinel") ? (h = {
            className: "x173jzuc xw7yly9 x2b8uid"
        }, t[14] = h) : h = t[14];
        var y;
        t[15] !== n || t[16] !== a.inform_module_behavior || t[17] !== a.see_results_button_text ? (y = a.inform_module_behavior === 1 ? s.jsx(r("Pressable.react"), {
            accessibilityRole: "button",
            onPress: n,
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "link",
                children: a.see_results_button_text
            })
        }) : null, t[15] = n, t[16] = a.inform_module_behavior, t[17] = a.see_results_button_text, t[18] = y) : y = t[18];
        var C;
        t[19] !== y ? (C = s.jsx("div", babelHelpers.extends({}, h, {
            children: y
        })), t[19] = y, t[20] = C) : C = t[20];
        var b;
        return t[21] !== p || t[22] !== _ || t[23] !== g || t[24] !== C ? (b = s.jsxs("div", {
            children: [p, _, g, C]
        }), t[21] = p, t[22] = _, t[23] = g, t[24] = C, t[25] = b) : b = t[25], b
    }

    function d(e) {
        var t;
        return e == null || (t = e.discoverChaining) == null ? void 0 : t.token
    }
    l.default = c
}), 98)