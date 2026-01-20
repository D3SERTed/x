__d("PolarisIGAdvancedProtectionPageIGDS.react", ["fbt", "ix", "AdvancedProtectionFalcoEvent", "CometRelay", "FXAccountsCenterTwoFactorSelectMethodDialog.entrypoint", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "Link.react", "PolarisChallengeShell.react", "PolarisIGAdvancedProtectionPageIGDSQuery.graphql", "PolarisIGAdvancedProtectionPageIGDS_isCheckpointed.graphql", "PolarisIGAdvancedProtectionPageUtils", "PolarisPageMetadata.react", "PolarisReactRedux.react", "XPolarisFeedControllerRouteBuilder", "getFXClientInterfaceName.entrypoint", "goForceFullPageRedirectTo", "nullthrows", "react", "react-compiler-runtime", "useCDSEntryPointDialog", "useOnRoutableDialogClose", "useVisibilityObserver"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c, d, m = d || (d = o("react")),
        p = d,
        _ = p.useCallback,
        f = p.useEffect,
        g = p.useMemo,
        h = p.useRef,
        y = p.useTransition,
        C = "IGAdvancedProtectionPage",
        b = "https://help.instagram.com/945221763907783",
        v = e !== void 0 ? e : e = n("PolarisIGAdvancedProtectionPageIGDSQuery.graphql");

    function S() {
        var e, t = o("react-compiler-runtime").c(49),
            a = o("PolarisReactRedux.react").useSelector(R),
            i = a.challenge,
            l = o("CometRelay").useLazyLoadQuery(v, {
                interface: r("getFXClientInterfaceName.entrypoint")()
            }),
            d = l.fxcal_settings.node,
            p = d.fx_advanced_protection_data,
            _ = d.viewer_identity,
            g = o("CometRelay").useRefetchableFragment(c !== void 0 ? c : c = n("PolarisIGAdvancedProtectionPageIGDS_isCheckpointed.graphql"), l),
            S = g[0],
            L = g[1],
            E = y(),
            k = E[1],
            I;
        t[0] !== L ? (I = function() {
            k(function() {
                L({}, {
                    fetchPolicy: "network-only"
                })
            })
        }, t[0] = L, t[1] = I) : I = t[1];
        var T = I,
            D;
        if (t[2] !== ((e = S.fxcal_settings.node.fx_advanced_protection_data) == null ? void 0 : e.is_checkpointed)) {
            var x;
            D = function() {
                var e, t;
                if (((e = (t = S.fxcal_settings.node.fx_advanced_protection_data) == null ? void 0 : t.is_checkpointed) != null ? e : !0) === !1) {
                    var n = r("XPolarisFeedControllerRouteBuilder").buildUri({});
                    r("goForceFullPageRedirectTo")(n)
                }
            }, t[2] = (x = S.fxcal_settings.node.fx_advanced_protection_data) == null ? void 0 : x.is_checkpointed, t[3] = D
        } else D = t[3];
        var $;
        t[4] !== S ? ($ = [S, k], t[4] = S, t[5] = $) : $ = t[5], f(D, $);
        var P = p == null ? void 0 : p.content.ig_checkpoint_pre_xmds,
            N;
        t[6] !== P ? (N = P != null ? P : {}, t[6] = P, t[7] = N) : N = t[7];
        var M = N,
            w = M.body_one,
            A = M.body_three,
            F = M.body_two,
            O;
        t[8] !== _.display_name || t[9] !== _.id || t[10] !== _.platform_info.name || t[11] !== _.platform_info.type || t[12] !== _.profile_identifier || t[13] !== _.profile_picture_info.url ? (O = {
            accountType: _.platform_info.type,
            id: _.id,
            name: _.display_name,
            platformName: _.platform_info.name,
            profileIdentifier: _.profile_identifier,
            profilePictureUrl: _.profile_picture_info.url
        }, t[8] = _.display_name, t[9] = _.id, t[10] = _.platform_info.name, t[11] = _.platform_info.type, t[12] = _.profile_identifier, t[13] = _.profile_picture_info.url, t[14] = O) : O = t[14];
        var B = O,
            W = h(!1),
            q;
        t[15] !== B.id ? (q = function() {
            W.current === !1 && (r("AdvancedProtectionFalcoEvent").log(function() {
                return {
                    account_id: B.id,
                    account_type: 2,
                    event: "impression",
                    surface: "igds_checkpoint_screen"
                }
            }), W.current = !0)
        }, t[15] = B.id, t[16] = q) : q = t[16];
        var U = q,
            V;
        t[17] !== U ? (V = {
            onVisible: U
        }, t[17] = U, t[18] = V) : V = t[18];
        var H = r("useVisibilityObserver")(V),
            G = i == null ? void 0 : i.challengeType,
            z;
        t[19] !== G ? (z = r("nullthrows")(G), t[19] = G, t[20] = z) : z = t[20];
        var j = z,
            K = r("useOnRoutableDialogClose")(),
            Q;
        t[21] !== B.accountType || t[22] !== B.id ? (Q = {
            accountID: B.id,
            accountType: B.accountType
        }, t[21] = B.accountType, t[22] = B.id, t[23] = Q) : Q = t[23];
        var X = r("useCDSEntryPointDialog")(r("FXAccountsCenterTwoFactorSelectMethodDialog.entrypoint"), Q),
            Y = X[0],
            J;
        t[24] !== B || t[25] !== K || t[26] !== T || t[27] !== Y ? (J = function() {
            r("AdvancedProtectionFalcoEvent").log(function() {
                return {
                    account_id: B.id,
                    account_type: 2,
                    event: "primary_button_click",
                    surface: "igds_checkpoint_screen"
                }
            }), Y({
                account: B,
                onClose: K,
                shouldWrapInDialog: !0
            }, T)
        }, t[24] = B, t[25] = K, t[26] = T, t[27] = Y, t[28] = J) : J = t[28];
        var Z = J,
            ee;
        t[29] === Symbol.for("react.memo_cache_sentinel") ? (ee = m.jsx(r("PolarisPageMetadata.react"), {
            id: C,
            title: "Advanced Protection"
        }), t[29] = ee) : ee = t[29];
        var te;
        t[30] === Symbol.for("react.memo_cache_sentinel") ? (te = m.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 6,
            marginEnd: 10,
            marginStart: 10,
            marginTop: 10,
            position: "relative",
            children: [m.jsx(r("IGCoreImage.react"), {
                alt: "",
                src: {
                    dark: u("262298"),
                    light: u("262300")
                }
            }), m.jsx(r("IGDSText.react"), {
                size: "label",
                testid: void 0,
                textAlign: "center",
                children: o("PolarisIGAdvancedProtectionPageUtils").advancedProtectionChallengeDialogTitle
            })]
        }), t[30] = te) : te = t[30];
        var ne;
        t[31] === Symbol.for("react.memo_cache_sentinel") ? (ne = m.jsx(r("Link.react"), {
            href: b,
            children: s._( /*BTDS*/ "Learn more")
        }), t[31] = ne) : ne = t[31];
        var re;
        t[32] !== w ? (re = m.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            marginEnd: 10,
            marginStart: 10,
            marginTop: 0,
            position: "relative",
            children: m.jsxs(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: [w, " ", ne]
            })
        }), t[32] = w, t[33] = re) : re = t[33];
        var oe;
        t[34] !== F ? (oe = m.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            marginEnd: 10,
            marginStart: 10,
            marginTop: 0,
            position: "relative",
            children: m.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: F
            })
        }), t[34] = F, t[35] = oe) : oe = t[35];
        var ae;
        t[36] !== A ? (ae = A != null ? m.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            marginEnd: 10,
            marginStart: 10,
            marginTop: 0,
            position: "relative",
            children: m.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: A
            })
        }) : null, t[36] = A, t[37] = ae) : ae = t[37];
        var ie;
        t[38] !== Z ? (ie = m.jsx(r("IGDSBox.react"), {
            marginBottom: 8,
            marginEnd: 10,
            marginStart: 10,
            marginTop: 0,
            position: "relative",
            children: m.jsx(r("IGDSButton.react"), {
                "data-testid": void 0,
                fullwidth: !0,
                label: o("PolarisIGAdvancedProtectionPageUtils").advancedProtectionChallengePrimaryButtonLabel,
                onClick: Z,
                size: "small",
                variant: "primary"
            })
        }), t[38] = Z, t[39] = ie) : ie = t[39];
        var le;
        t[40] !== H || t[41] !== re || t[42] !== oe || t[43] !== ae || t[44] !== ie ? (le = m.jsxs(r("IGDSBox.react"), {
            containerRef: H,
            flex: "grow",
            marginEnd: "auto",
            marginStart: "auto",
            position: "relative",
            width: "100%",
            children: [te, re, oe, ae, ie]
        }), t[40] = H, t[41] = re, t[42] = oe, t[43] = ae, t[44] = ie, t[45] = le) : le = t[45];
        var se;
        return t[46] !== j || t[47] !== le ? (se = m.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: !0,
            hideLanguageSwitcher: !0,
            hideMobileBackButton: !0,
            hideSwitchAccountsButton: !0,
            showDesktopRewindButton: !0,
            step: j,
            children: [ee, le]
        }), t[46] = j, t[47] = le, t[48] = se) : se = t[48], se
    }

    function R(e) {
        return e.challenge
    }
    l.default = S
}), 226)