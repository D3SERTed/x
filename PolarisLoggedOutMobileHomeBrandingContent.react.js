__d("PolarisLoggedOutMobileHomeBrandingContent.react", ["fbt", "ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSIgLogoFilledIcon.react", "IGDSListCell.react", "IGDSText.react", "PolarisLandingFormUtils", "PolarisLoggedOutCarouselCard.react", "PolarisLoggedOutCtaClickLogger", "PolarisNavigationUtils", "XPolarisStarterPackDirectoryControllerRouteBuilder", "react", "react-compiler-runtime", "usePolarisLOXMobileHomepageDesign", "usePolarisPageID", "usePolarisRouteConfig"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = {
            joinButton: {
                paddingInlineEnd: "x64bnmy",
                paddingInlineStart: "x13jy36j",
                $$css: !0
            },
            starterPackHeader: {
                backgroundColor: "xvbhtw8",
                borderBottomColor: "x1bs97v6",
                borderBottomStyle: "x1q0q8m5",
                borderBottomWidth: "xso031l",
                marginTop: "xxhku1v",
                paddingBottom: "xsag5q8",
                paddingTop: "xz9dl7a",
                zIndex: "x1vjfegm",
                $$css: !0
            }
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(16),
            n = e.onLogoClick,
            a;
        if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
            var i;
            a = [{
                images: [u("914477"), u("914478"), u("914479")],
                texts: [(i = o("PolarisLandingFormUtils")).WATCH_SEND_SHORT_VIDEOS, i.SEE_FRIENDS_CREATORS_UPDATES, i.FIND_SHARE_INTERESTS]
            }, {
                images: [u("914480"), u("914481"), u("914482")],
                texts: [i.COMMUNITY_Q_AND_A, i.MATCH_MUSIC_TO_MOMENTS, i.SAVE_CORE_MEMORIES]
            }, {
                images: [u("914483"), u("914484"), u("914485")],
                texts: [i.SHARE_WITH_CLOSE_FRIENDS, i.SPARK_DM_CONVERSATIONS, i.DROP_QUICK_NOTES]
            }], t[0] = a
        } else a = t[0];
        var l = a,
            m = r("usePolarisLOXMobileHomepageDesign")(),
            _ = m.isLOXMobileHomepageDesign,
            f = r("usePolarisLOXMobileHomepageDesign")(),
            g = f.isStarterPackDesign,
            h = r("usePolarisRouteConfig")(),
            y = h.showBrandingPageWithNav,
            C = y === !0,
            b = r("usePolarisPageID")(),
            v;
        t[1] !== g || t[2] !== b ? (v = g && c.jsx(r("IGDSBox.react"), {
            direction: "row",
            justifyContent: "center",
            marginBottom: 5,
            position: "sticky",
            top: !0,
            xstyle: d.starterPackHeader,
            children: c.jsx(r("IGDSListCell.react"), {
                addOnEnd: c.jsx(r("IGDSButton.react"), {
                    display: "block",
                    label: s._( /*BTDS*/ "Join"),
                    onClick: function() {
                        o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("open_starter_pack_directory", "full_page", b, {
                            isDismissible: !1
                        }), o("PolarisNavigationUtils").openURL(r("XPolarisStarterPackDirectoryControllerRouteBuilder").buildURL({}))
                    },
                    variant: "primary",
                    xstyle: d.joinButton
                }),
                content: c.jsx(r("IGDSText.react"), {
                    size: "body",
                    weight: "semibold",
                    children: "Customize a feed based on your interests when you join."
                })
            })
        }), t[1] = g, t[2] = b, t[3] = v) : v = t[3];
        var S;
        t[4] !== C || t[5] !== _ || t[6] !== n ? (S = C || _ ? c.jsx(r("IGDSBox.react"), {
            alignItems: "baseline",
            marginBottom: 5,
            marginTop: 2,
            paddingX: 2,
            children: c.jsx(r("IGDSButton.react"), {
                icon: c.jsx(r("IGDSIgLogoFilledIcon.react"), {
                    alt: s._( /*BTDS*/ "Instagram"),
                    color: "ig-primary-text",
                    size: 47
                }),
                onClick: n,
                variant: "tertiary"
            })
        }) : c.jsx(r("IGDSBox.react"), {
            alignItems: "baseline",
            marginBottom: 3,
            paddingX: 6,
            children: c.jsx(r("IGDSIgLogoFilledIcon.react"), {
                alt: s._( /*BTDS*/ "Instagram"),
                color: "ig-primary-text",
                size: 47
            })
        }), t[4] = C, t[5] = _, t[6] = n, t[7] = S) : S = t[7];
        var R;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (R = s._( /*BTDS*/ "Landing image"), t[8] = R) : R = t[8];
        var L;
        t[9] === Symbol.for("react.memo_cache_sentinel") ? (L = c.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 13,
            marginTop: 10,
            paddingX: 6,
            children: [c.jsx(r("IGCoreImage.react"), {
                alt: R,
                "data-testid": void 0,
                src: {
                    light: u("914486")
                }
            }), c.jsx("div", {
                className: "x1qz8m4s xnh215r x1j61x8r x2b8uid xcg35fi xo1l8bm xmx5zq6 x9d7mpn x14vqqas",
                children: o("PolarisLandingFormUtils").SHARE_EVERYDAY_MOMENTS_FBT
            })]
        }), t[9] = L) : L = t[9];
        var E;
        t[10] !== v || t[11] !== S ? (E = c.jsxs(c.Fragment, {
            children: [v, S, L]
        }), t[10] = v, t[11] = S, t[12] = E) : E = t[12];
        var k = E,
            I;
        t[13] === Symbol.for("react.memo_cache_sentinel") ? (I = l.map(p), t[13] = I) : I = t[13];
        var T = I,
            D;
        return t[14] !== k ? (D = c.jsxs(c.Fragment, {
            children: [k, T]
        }), t[14] = k, t[15] = D) : D = t[15], D
    }

    function p(e, t) {
        return c.jsx("div", {
            className: "x1byr4rc xyri2b x1egpv2n x1c1uobl",
            children: c.jsx(r("PolarisLoggedOutCarouselCard.react"), {
                images: e.images,
                texts: e.texts
            }, t)
        }, t)
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = m
}), 226)