__d("PolarisFollowButton.react", ["invariant", "CometRelay", "CometRouteURL", "IGDSBox.react", "IGDSChevronIcon.react", "IGNavChain", "IgProfileActionFalcoEvent", "JSResourceForInteraction", "PolarisConnectionsLogger", "PolarisFollowButtonContent.react", "PolarisFollowButton_user.graphql", "PolarisGenericStrings", "PolarisIGCoreButton.react", "PolarisIGCoreText", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisProfileUtils", "PolarisRelationshipTypes", "PolarisStoriesLoggingUtils", "QPLUserFlow", "emptyFunction", "fetchPolarisLoggedOutExperiment", "polarisLogAction", "polarisRelationshipSelectors.react", "promiseDone", "qex", "qpl", "react", "react-compiler-runtime", "useIGDSLazyDialog", "usePolarisDynamicIpadUpsell", "usePolarisHandleUnfollow", "usePolarisLoggedOutIntentAction", "usePolarisOpenApp", "usePolarisPageID", "usePolarisViewer"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = r("JSResourceForInteraction")("PolarisBlockDialogContainer.react").__setRef("PolarisFollowButton.react"),
        m = r("JSResourceForInteraction")("PolarisBlockDialog.next.react").__setRef("PolarisFollowButton.react"),
        p = Object.freeze({});

    function _(t) {
        var a = o("react-compiler-runtime").c(83),
            i = t.analyticsContext,
            l = t.analyticsExtra,
            u = t.borderless,
            _ = t.clickPoint,
            C = t.expanded,
            b = t.fullWidth,
            v = t.hasDropdown,
            S = t.isInline,
            R = t.isFollowing,
            L = t.isProcessing,
            E = t["data-testid"],
            k = t.handleUnfollow,
            I = t.size,
            T = t.onClick,
            D = t.onExpand,
            x = t.onFollowUser,
            $ = t.onLoggedOutIntentMouseEnter,
            P = t.onLoggedOutIntentClick,
            N = t.onUnfollowUser,
            M = t.primaryCTAColor,
            w = t.relationship,
            A = t.secondaryCTAColor,
            F = t.shouldShowFollowingChevron,
            O = t.shouldShowUnfollowDialog,
            B = t.useFollowBack,
            W = t.useFollowIcon,
            q = t.isPrivateAccount,
            U = t.useIcon,
            V = t.userId,
            H = t.username,
            G = t.useSmallText,
            z = t.user,
            j = l === void 0 ? p : l,
            K = b === void 0 ? !1 : b,
            Q = v === void 0 ? !1 : v,
            X = S === void 0 ? !1 : S,
            Y = I === void 0 ? "small" : I,
            J = T === void 0 ? r("emptyFunction") : T,
            Z = D === void 0 ? r("emptyFunction") : D,
            ee = M === void 0 ? "ig-primary-button" : M,
            te = A === void 0 ? "ig-secondary-button" : A,
            ne = O === void 0 ? !0 : O,
            re = B === void 0 ? !1 : B,
            oe = W === void 0 ? !1 : W,
            ae = G === void 0 ? !1 : G,
            ie = r("usePolarisViewer")(),
            le = (ie == null ? void 0 : ie.id) != null,
            se = o("CometRelay").useFragment(e !== void 0 ? e : e = n("PolarisFollowButton_user.graphql"), z),
            ue = r("usePolarisLoggedOutIntentAction")(),
            ce = o("usePolarisDynamicIpadUpsell").usePolarisDesktopExcludingIpad();
        !(Q === !0 && X === !0) || s(0, 51669);
        var de;
        a[0] !== w ? (de = o("polarisRelationshipSelectors.react").isBlockedByViewer(w), a[0] = w, a[1] = de) : de = a[1];
        var me = de,
            pe;
        a[2] !== w ? (pe = o("polarisRelationshipSelectors.react").getFollowedByViewer(w), a[2] = w, a[3] = pe) : pe = a[3];
        var _e = pe,
            fe = L === !0 || !_e.stable,
            ge = o("CometRouteURL").useRouteURLPath(),
            he = r("useIGDSLazyDialog")(d),
            ye = he[0],
            Ce = r("useIGDSLazyDialog")(m),
            be = Ce[0],
            ve = o("CometRelay").useRelayEnvironment(),
            Se = r("usePolarisPageID")(),
            Re = r("usePolarisOpenApp")(),
            Le;
        a[4] !== i || a[5] !== j || a[6] !== C || a[7] !== Q || a[8] !== R || a[9] !== Z || a[10] !== x || a[11] !== V ? (Le = function(t) {
            r("QPLUserFlow").start(r("qpl")._(379204720, "1722"), {
                annotations: {
                    string: {
                        source: i
                    }
                }
            }), x(V, i, j).then(function() {
                !t && Q === !0 && C !== !0 && Z()
            }).catch(h), t && Q === !0 && C !== !0 && Z(), R != null && y(j, R, V)
        }, a[4] = i, a[5] = j, a[6] = C, a[7] = Q, a[8] = R, a[9] = Z, a[10] = x, a[11] = V, a[12] = Le) : Le = a[12];
        var Ee = Le,
            ke;
        a[13] !== i || a[14] !== j || a[15] !== N || a[16] !== ne || a[17] !== V ? (ke = {
            analyticsContext: i,
            analyticsExtra: j,
            onUnfollowUser: N,
            shouldShowUnfollowDialog: ne,
            userId: V
        }, a[13] = i, a[14] = j, a[15] = N, a[16] = ne, a[17] = V, a[18] = ke) : ke = a[18];
        var Ie = r("usePolarisHandleUnfollow")(ke),
            Te;
        a[19] !== i || a[20] !== Se || a[21] !== ve || a[22] !== ce || a[23] !== J || a[24] !== P || a[25] !== Re || a[26] !== ue || a[27] !== ge || a[28] !== H || a[29] !== le ? (Te = function(t) {
            r("polarisLogAction")("loggedOutFollowAttempt", {
                source: i
            }), !le || s(0, 51668), J(t), t.preventDefault();
            var e = o("PolarisLinkBuilder").buildLoginLink(ge, {
                source: "follow"
            });
            if (ce) o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("follow", "contextual_cta", Se), P == null || P(e, "follow");
            else {
                var n = r("qex")._("647");
                r("promiseDone")(r("fetchPolarisLoggedOutExperiment")(ve, {
                    name: "ig_acquisition_logged_out_upsells",
                    param: "enable_direct_deeplink_on_follow_button"
                }).then(g).catch()), n === !0 ? (o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("follow", "full_page", Se, {
                    isDismissible: !0
                }), Re()) : (o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("follow", "contextual_cta", Se), ue({
                    source: "follow",
                    username: H
                }))
            }
        }, a[19] = i, a[20] = Se, a[21] = ve, a[22] = ce, a[23] = J, a[24] = P, a[25] = Re, a[26] = ue, a[27] = ge, a[28] = H, a[29] = le, a[30] = Te) : Te = a[30];
        var De = Te,
            xe;
        a[31] !== ce || a[32] !== $ ? (xe = function() {
            ce && ($ == null || $())
        }, a[31] = ce, a[32] = $, a[33] = xe) : xe = a[33];
        var $e = xe,
            Pe;
        if (a[34] !== i || a[35] !== _ || a[36] !== _e.stable || a[37] !== _e.state || a[38] !== Ee || a[39] !== k || a[40] !== Ie || a[41] !== me || a[42] !== J || a[43] !== w || a[44] !== ye || a[45] !== be || a[46] !== se || a[47] !== V || a[48] !== H || a[49] !== le) {
            Pe = function(t) {
                if (le || s(0, 51670), J(t), !t.isDefaultPrevented()) {
                    var e = o("PolarisStoriesLoggingUtils").getLoggingFollowStatus(w);
                    if (o("PolarisConnectionsLogger").logConnectionAction({
                            clickPoint: _,
                            containerModule: i,
                            eventName: "follow_button_tapped",
                            followStatus: e,
                            targetId: V
                        }), !!_e.stable) {
                        if (me) {
                            r("QPLUserFlow").start(r("qpl")._(379204232, "1261"), {
                                annotations: {
                                    string: {
                                        source: i
                                    }
                                }
                            }), se != null ? be({
                                user: se
                            }, Ne) : ye({
                                relationship: w,
                                userId: V,
                                username: H
                            }, Ne);
                            return
                        }
                        e: switch (_e.state) {
                            case o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING:
                            case o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED: {
                                (k != null ? k : Ie)();
                                break e
                            }
                            case o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING:
                                Ee(!0)
                        }
                    }
                }
            };
            var Ne = f;
            a[34] = i, a[35] = _, a[36] = _e.stable, a[37] = _e.state, a[38] = Ee, a[39] = k, a[40] = Ie, a[41] = me, a[42] = J, a[43] = w, a[44] = ye, a[45] = be, a[46] = se, a[47] = V, a[48] = H, a[49] = le, a[50] = Pe
        } else Pe = a[50];
        var Me;
        a[51] !== i || a[52] !== q || a[53] !== ee || a[54] !== w || a[55] !== te || a[56] !== le ? (Me = {
            analyticsContext: i,
            isPrivateAccount: q,
            primaryCTAColor: ee,
            relationship: w,
            secondaryCTAColor: te,
            viewerLoggedIn: le
        }, a[51] = i, a[52] = q, a[53] = ee, a[54] = w, a[55] = te, a[56] = le, a[57] = Me) : Me = a[57];
        var we = o("PolarisProfileUtils").useFollowButtonColor(Me),
            Ae = we.buttonColor,
            Fe;
        a[58] !== w || a[59] !== re || a[60] !== oe || a[61] !== U ? (Fe = c.jsx(r("PolarisFollowButtonContent.react"), {
            relationship: w,
            useFollowBack: re,
            useFollowIcon: oe,
            useIcon: U
        }), a[58] = w, a[59] = re, a[60] = oe, a[61] = U, a[62] = Fe) : Fe = a[62];
        var Oe = Fe,
            Be = Y === "large",
            We = le ? Pe : De,
            qe = le ? void 0 : $e,
            Ue = X ? 0 : 1,
            Ve;
        a[63] !== Oe || a[64] !== ae ? (Ve = ae ? c.jsx(r("PolarisIGCoreText").Body2Emphasized, {
            color: "ig-secondary-button",
            children: Oe
        }) : c.jsx(r("PolarisIGCoreText").BodyEmphasized, {
            color: "ig-secondary-button",
            zeroMargin: !0,
            children: Oe
        }), a[63] = Oe, a[64] = ae, a[65] = Ve) : Ve = a[65];
        var He;
        a[66] !== _e.state || a[67] !== F ? (He = _e.state === o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING && F === !0 && c.jsx(r("IGDSBox.react"), {
            justifyContent: "center",
            marginStart: 1,
            position: "relative",
            children: c.jsx(r("IGDSChevronIcon.react"), {
                alt: o("PolarisGenericStrings").DOWN_CHEVRON_ALT,
                direction: "down",
                size: 12
            })
        }), a[66] = _e.state, a[67] = F, a[68] = He) : He = a[68];
        var Ge;
        a[69] !== Ue || a[70] !== Ve || a[71] !== He ? (Ge = c.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            height: "100%",
            justifyContent: "center",
            paddingX: Ue,
            position: "relative",
            children: [Ve, He]
        }), a[69] = Ue, a[70] = Ve, a[71] = He, a[72] = Ge) : Ge = a[72];
        var ze;
        return a[73] !== u || a[74] !== Ae || a[75] !== K || a[76] !== fe || a[77] !== Be || a[78] !== We || a[79] !== qe || a[80] !== Ge || a[81] !== E ? (ze = c.jsx(r("PolarisIGCoreButton.react"), {
            borderless: u,
            color: Ae,
            "data-testid": void 0,
            fullWidth: K,
            large: Be,
            loading: fe,
            onClick: We,
            onMouseEnter: qe,
            children: Ge
        }), a[73] = u, a[74] = Ae, a[75] = K, a[76] = fe, a[77] = Be, a[78] = We, a[79] = qe, a[80] = Ge, a[81] = E, a[82] = ze) : ze = a[82], ze
    }

    function f() {
        r("QPLUserFlow").endCancel(r("qpl")._(379204232, "1261"))
    }

    function g() {}

    function h(e) {
        throw e
    }

    function y(e, t, n) {
        var o = e == null ? void 0 : e.media_id_attribution;
        r("IgProfileActionFalcoEvent").log(function() {
            var e;
            return {
                action: "follow",
                click_point: "button_tray",
                follow_status: t ? "following" : "not_following",
                media_id_attribution: o,
                nav_chain: (e = r("IGNavChain").getInstance()) == null ? void 0 : e.getNavChainForSend(),
                profile_user_id: n
            }
        })
    }
    l.default = _
}), 98)