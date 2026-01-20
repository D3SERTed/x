__d("PolarisSearchResultItem.react", ["FBLogger", "PolarisSearchConstants", "PolarisSearchContext.react", "PolarisSearchResultBodylessInformModuleItem.react", "PolarisSearchResultHashtagItem.react", "PolarisSearchResultInformModuleItem.react", "PolarisSearchResultInformModuleUtils", "PolarisSearchResultKeywordItem.react", "PolarisSearchResultPlaceItem.react", "PolarisSearchResultUserItem.react", "PolarisUA", "polarisGetSearchResultsFromSearchResultsData", "polarisWithRemountOnChange", "react", "react-compiler-runtime", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext,
        c = 4,
        d = 6;

    function m(e) {
        var t, n = o("react-compiler-runtime").c(52),
            a = e.index,
            i = e.onClick,
            l = e.onDismiss,
            m = e.onFocus,
            p = e.onMouseEnter,
            _ = e.onStoryClick,
            f = e.result,
            g = e.searchedForQuery,
            h = e.selectedIndex,
            y = (t = u(o("PolarisSearchContext.react").PolarisSearchContext)) == null ? void 0 : t.placement,
            C;
        n[0] !== i || n[1] !== f ? (C = function(t) {
            i(f, t)
        }, n[0] = i, n[1] = f, n[2] = C) : C = n[2];
        var b = C,
            v;
        n[3] !== l || n[4] !== f ? (v = function(t) {
            l && (t.stopPropagation(), l(f, t))
        }, n[3] = l, n[4] = f, n[5] = v) : v = n[5];
        var S = v,
            R;
        n[6] !== _ || n[7] !== f ? (R = function() {
            _ && _(f)
        }, n[6] = _, n[7] = f, n[8] = R) : R = n[8];
        var L = R,
            E;
        n[9] !== a || n[10] !== m ? (E = function(t) {
            a != null && m && m(a, t)
        }, n[9] = a, n[10] = m, n[11] = E) : E = n[11];
        var k = E,
            I;
        n[12] !== a || n[13] !== p ? (I = function(t) {
            a != null && p && p(a, t)
        }, n[12] = a, n[13] = p, n[14] = I) : I = n[14];
        var T = I,
            D = y === o("PolarisSearchContext.react").SearchPlacement.SidebarSearchPanel,
            x = D ? d : c,
            $ = null,
            P = null;
        e: switch (f.type) {
            case o("PolarisSearchConstants").USER_RESULT: {
                P = "user_" + f.username;
                var N = l && S,
                    M;
                n[15] !== b || n[16] !== L || n[17] !== f || n[18] !== x || n[19] !== N ? (M = s.jsx(r("PolarisSearchResultUserItem.react"), {
                    onClick: b,
                    onDismiss: N,
                    onStoryClick: L,
                    paddingX: x,
                    result: f
                }), n[15] = b, n[16] = L, n[17] = f, n[18] = x, n[19] = N, n[20] = M) : M = n[20], $ = M;
                break e
            }
            case o("PolarisSearchConstants").HASHTAG_RESULT: {
                P = "hashtag_" + f.name;
                var w = l && S,
                    A;
                n[21] !== b || n[22] !== f || n[23] !== x || n[24] !== w ? (A = s.jsx(r("PolarisSearchResultHashtagItem.react"), {
                    onClick: b,
                    onDismiss: w,
                    paddingX: x,
                    result: f
                }), n[21] = b, n[22] = f, n[23] = x, n[24] = w, n[25] = A) : A = n[25], $ = A;
                break e
            }
            case o("PolarisSearchConstants").PLACE_RESULT: {
                P = "place_" + f.locationId;
                var F = l && S,
                    O;
                n[26] !== b || n[27] !== f || n[28] !== x || n[29] !== F ? (O = s.jsx(r("PolarisSearchResultPlaceItem.react"), {
                    onClick: b,
                    onDismiss: F,
                    paddingX: x,
                    result: f
                }), n[26] = b, n[27] = f, n[28] = x, n[29] = F, n[30] = O) : O = n[30], $ = O;
                break e
            }
            case o("PolarisSearchConstants").KEYWORD_RESULT: {
                P = "keyword_" + f.name;
                var B = l && S,
                    W;
                n[31] !== b || n[32] !== f || n[33] !== x || n[34] !== B ? (W = s.jsx(r("PolarisSearchResultKeywordItem.react"), {
                    onClick: b,
                    onDismiss: B,
                    paddingX: x,
                    result: f
                }), n[31] = b, n[32] = f, n[33] = x, n[34] = B, n[35] = W) : W = n[35], $ = W;
                break e
            }
            case o("PolarisSearchConstants").INFORM_MODULE_RESULT: {
                P = "inform_module_" + f.category_id;
                var q;
                n[36] !== b || n[37] !== f || n[38] !== g ? (q = o("PolarisSearchResultInformModuleUtils").shouldShowBodylessInformMessage(f == null ? void 0 : f.inform_module_behavior) ? s.jsx(r("PolarisSearchResultBodylessInformModuleItem.react"), {
                    result: f,
                    searchedForQuery: g
                }) : s.jsx(r("PolarisSearchResultInformModuleItem.react"), {
                    onClick: b,
                    result: f,
                    searchedForQuery: g
                }), n[36] = b, n[37] = f, n[38] = g, n[39] = q) : q = n[39], $ = q;
                break e
            }
            default:
                r("vulture")("LGQKN8yxoNQHeu0gekH9cgUdfwY="), r("FBLogger")("ig_web").mustfix("Unsupported result type %s", f.type)
        }
        if (o("PolarisUA").isDesktop()) {
            var U;
            n[40] !== a || n[41] !== h ? (U = h != null && a === h ? "xv3qemq" : null, n[40] = a, n[41] = h, n[42] = U) : U = n[42];
            var V = a != null ? "search-result-item-" + a : null,
                H;
            return n[43] !== k || n[44] !== T || n[45] !== P || n[46] !== $ || n[47] !== U || n[48] !== V ? (H = s.jsx("div", {
                className: U,
                "data-testid": void 0,
                onFocus: k,
                onMouseEnter: T,
                role: "none",
                children: $
            }, P), n[43] = k, n[44] = T, n[45] = P, n[46] = $, n[47] = U, n[48] = V, n[49] = H) : H = n[49], H
        }
        var G;
        return n[50] !== $ ? (G = s.jsx("li", {
            children: $
        }), n[50] = $, n[51] = G) : G = n[51], G
    }

    function p(e, t) {
        return o("polarisGetSearchResultsFromSearchResultsData").getKeyFromSearchResult(e.result) !== o("polarisGetSearchResultsFromSearchResultsData").getKeyFromSearchResult(t.result)
    }
    var _ = r("polarisWithRemountOnChange")(p)(m);
    l.default = _
}), 98)