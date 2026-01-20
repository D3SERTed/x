__d("PolarisSearchResultBodylessInformModuleItem.react", ["IGDSBox.react", "IGDSLink.react", "IGDSTextVariants.react", "IGNavChain", "InstagramInformModuleButtonClickFalcoEvent", "PolarisNavigationUtils", "PolarisReactRedux.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.result,
            a = e.searchedForQuery,
            i = o("PolarisReactRedux.react").useSelector(c),
            l;
        t[0] !== n.action_link || t[1] !== n.category_id || t[2] !== n.category_name || t[3] !== i || t[4] !== a ? (l = function() {
            r("InstagramInformModuleButtonClickFalcoEvent").log(function() {
                var e;
                return {
                    canonical_nav_chain: ((e = r("IGNavChain").getInstance()) == null ? void 0 : e.getNavChainForSend()) || "",
                    category_id: n.category_id,
                    category_name: n.category_name,
                    query_text: a,
                    search_session_id: i
                }
            }), o("PolarisNavigationUtils").openURL(n.action_link)
        }, t[0] = n.action_link, t[1] = n.category_id, t[2] = n.category_name, t[3] = i, t[4] = a, t[5] = l) : l = t[5];
        var u = l,
            d;
        t[6] !== u || t[7] !== n.action_text ? (d = s.jsx(r("IGDSLink.react"), {
            color: "link",
            onClick: u,
            children: n.action_text
        }), t[6] = u, t[7] = n.action_text, t[8] = d) : d = t[8];
        var m;
        return t[9] !== n.body_text || t[10] !== d ? (m = s.jsx("div", {
            children: s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 5,
                marginEnd: 5,
                marginStart: 5,
                marginTop: 1,
                position: "relative",
                children: s.jsxs(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    textAlign: "center",
                    children: [n.body_text, " ", d]
                })
            })
        }), t[9] = n.body_text, t[10] = d, t[11] = m) : m = t[11], m
    }

    function c(e) {
        var t;
        return e == null || (t = e.discoverChaining) == null ? void 0 : t.token
    }
    l.default = u
}), 98)