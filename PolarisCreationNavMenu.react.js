__d("PolarisCreationNavMenu.react", ["fbt", "CometPlaceholder.react", "CometRelay", "IGDSAiStudioPanoOutlineIcon.react", "IGDSLivePanoOutline24Icon.react", "IGDSMediaPanoOutlineIcon.react", "IGDSPromotePanoOutline24Icon.react", "IGXGenAIStudioCreateControllerRouteBuilder", "JSResourceForInteraction", "KirbyClientLogger", "PolarisBoostGatingUtils", "PolarisBoostMediaPickerUtils", "PolarisIsLiveProducerEnabled", "PolarisLoadingModal.react", "PolarisNavigationActions", "PolarisNavigationPopover.react", "PolarisPromotedPostsLogger", "PolarisReactRedux.react", "QPLUserFlow", "emptyFunction", "gkx", "lazyLoadComponent", "qpl", "react", "react-compiler-runtime", "useKirbyImpressionLogging", "usePolarisAdToolsPartnerContentAvailable", "usePolarisAdToolsRecentPostSuggestion", "usePolarisAnalyticsContext", "usePolarisCreationDialog.react", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useMemo,
        p = c.useState,
        _ = r("lazyLoadComponent")(r("JSResourceForInteraction")("PolarisBoostCreateAdDialog.react").__setRef("PolarisCreationNavMenu.react")),
        f = s._( /*BTDS*/ "Post"),
        g = s._( /*BTDS*/ "Live video"),
        h = s._( /*BTDS*/ "Ad"),
        y = s._( /*BTDS*/ "AI");

    function C(e) {
        var t, n = o("react-compiler-runtime").c(40),
            a = e.isVisible,
            l = e.onClose,
            s = e.viewer,
            c = l === void 0 ? r("emptyFunction") : l,
            d = o("PolarisReactRedux.react").useDispatch(),
            m = r("usePolarisCreationDialog.react")(),
            C = m[0],
            b = r("usePolarisAnalyticsContext")(),
            v = o("KirbyClientLogger").useLogger(),
            S;
        n[0] !== b ? (S = new(o("PolarisPromotedPostsLogger")).PolarisPromotedPostsLogger({
            entry_point: o("PolarisPromotedPostsLogger").getPolarisBoostEntryPointType(b),
            m_pk: null,
            waterfall_id: r("uuidv4")()
        }), n[0] = b, n[1] = S) : S = n[1];
        var R = S,
            L;
        n[2] !== b || n[3] !== c || n[4] !== C ? (L = function(t) {
            r("QPLUserFlow").start(r("qpl")._(379199405, "1518"), {
                annotations: {
                    string: {
                        source: b
                    }
                }
            }), c(t, !0), C({})
        }, n[2] = b, n[3] = c, n[4] = C, n[5] = L) : L = n[5];
        var E = L,
            k;
        n[6] !== d || n[7] !== c ? (k = function(t) {
            c(t, !0), d(o("PolarisNavigationActions").openLiveCreationModal())
        }, n[6] = d, n[7] = c, n[8] = k) : k = n[8];
        var I = k,
            T;
        n[9] === Symbol.for("react.memo_cache_sentinel") ? (T = u.jsx(r("IGDSMediaPanoOutlineIcon.react"), {
            alt: f,
            size: 24
        }), n[9] = T) : T = n[9];
        var D;
        n[10] !== E ? (D = {
            "data-testid": "feed-post-menu-item",
            icon: T,
            onClick: E,
            title: f
        }, n[10] = E, n[11] = D) : D = n[11];
        var x = [D];
        if (o("PolarisIsLiveProducerEnabled").isLiveProducerEnabled()) {
            var $;
            n[12] === Symbol.for("react.memo_cache_sentinel") ? ($ = u.jsx(r("IGDSLivePanoOutline24Icon.react"), {
                alt: g,
                size: 24
            }), n[12] = $) : $ = n[12];
            var P;
            n[13] !== I ? (P = {
                icon: $,
                onClick: I,
                title: g
            }, n[13] = I, n[14] = P) : P = n[14], x.push(P)
        }
        var N = (t = s == null ? void 0 : s.isProfessionalAccount) != null ? t : !1,
            M = o("CometRelay").useQueryLoader(o("usePolarisAdToolsRecentPostSuggestion").PolarisAdToolsRecentPostSuggestionQuery),
            w = M[0],
            A = M[1],
            F = o("CometRelay").useQueryLoader(o("usePolarisAdToolsPartnerContentAvailable").PolarisAdToolsPartnerContentAvailableQuery),
            O = F[0],
            B = F[1],
            W = p(!1),
            q = W[0],
            U = W[1],
            V;
        n[15] !== b || n[16] !== R || n[17] !== B || n[18] !== A || n[19] !== c || n[20] !== U || n[21] !== (s == null ? void 0 : s.id) ? (V = function(t) {
            if (R == null || R.logTapComponent("create_ad_button", "main_navigation"), o("PolarisBoostGatingUtils").isEligibleForSimplifiedAdCreationFlow()) c(t, !0), o("PolarisBoostMediaPickerUtils").handleMediaPickerButtonClickWithLogging(b, r("uuidv4")());
            else {
                var e;
                A({
                    request_data: {
                        suggestion_reasons: ["MOST_RECENT", "MOST_RECENT"]
                    }
                }), B({
                    count: 1,
                    media_product_type: null,
                    query_params: {
                        access_token: "",
                        id: (e = s == null ? void 0 : s.id) != null ? e : ""
                    },
                    show_only_partner_content: !0,
                    timeframe: "LIFETIME"
                }), U(!0), c(t, !0)
            }
        }, n[15] = b, n[16] = R, n[17] = B, n[18] = A, n[19] = c, n[20] = U, n[21] = s == null ? void 0 : s.id, n[22] = V) : V = n[22], s == null || s.id;
        var H = V;
        if (N) {
            var G;
            n[23] === Symbol.for("react.memo_cache_sentinel") ? (G = u.jsx(r("IGDSPromotePanoOutline24Icon.react"), {
                alt: h,
                size: 24
            }), n[23] = G) : G = n[23];
            var z;
            n[24] !== H ? (z = {
                "data-testid": "create-ad-nav-item",
                icon: G,
                onClick: H,
                title: h
            }, n[24] = H, n[25] = z) : z = n[25], x.push(z)
        }
        var j;
        n[26] === Symbol.for("react.memo_cache_sentinel") ? (j = {
            event: "kirby_ig_web_create_entrypoint_menu_shown"
        }, n[26] = j) : j = n[26];
        var K = r("useKirbyImpressionLogging")(j);
        if (r("gkx")("4126")) {
            var Q;
            if (n[27] === Symbol.for("react.memo_cache_sentinel")) {
                var X;
                Q = (X = r("IGXGenAIStudioCreateControllerRouteBuilder").buildUri({}).setSubDomain("aistudio")) == null || (X = X.addQueryParam("utm_source", "ig_web_nav_create")) == null ? void 0 : X.toString(), n[27] = Q
            } else Q = n[27];
            var Y = Q;
            if (Y != null) {
                var J;
                n[28] === Symbol.for("react.memo_cache_sentinel") ? (J = u.jsx(r("IGDSAiStudioPanoOutlineIcon.react"), {
                    alt: y,
                    size: 24
                }), n[28] = J) : J = n[28];
                var Z;
                n[29] !== v ? (Z = function() {
                    return v({
                        event: "kirby_ig_web_create_entrypoint_menu_clicked"
                    })
                }, n[29] = v, n[30] = Z) : Z = n[30];
                var ee;
                n[31] !== K || n[32] !== Z ? (ee = {
                    bodyHref: Y,
                    icon: J,
                    onClick: Z,
                    ref: K,
                    title: y
                }, n[31] = K, n[32] = Z, n[33] = ee) : ee = n[33], x.push(ee)
            }
        }
        var te;
        n[34] !== O || n[35] !== w || n[36] !== U || n[37] !== q ? (te = q && w != null && O != null && u.jsx(r("CometPlaceholder.react"), {
            fallback: u.jsx(r("PolarisLoadingModal.react"), {}),
            name: i.id,
            children: u.jsx(_, {
                isFromMainNav: !0,
                onClick: function() {
                    U(!1)
                },
                usePolarisAdToolsPartnerContentAvailableQueryRef: O,
                usePolarisAdToolsRecentPostSuggestionQueryRef: w
            })
        }), n[34] = O, n[35] = w, n[36] = U, n[37] = q, n[38] = te) : te = n[38];
        var ne;
        return n[39] === Symbol.for("react.memo_cache_sentinel") ? (ne = {
            width: 200
        }, n[39] = ne) : ne = n[39], u.jsxs(u.Fragment, {
            children: [te, u.jsx(r("PolarisNavigationPopover.react"), {
                isVisible: a,
                items: x,
                onClose: c,
                popoverStyle: ne
            })]
        })
    }
    l.default = C
}), 226)