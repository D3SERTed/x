__d("PolarisSideNavSubpanel.react", ["CometPlaceholder.react", "CometRelay", "IGDSBox.react", "IGDSIconButton.react", "IGDSSpinner.react", "IGDSText.react", "IGDSXPanoOutlineIcon.react", "JSResourceForInteraction", "PolarisActivityFeedContext.react", "PolarisActivityFeedGlimmersLoadingState.react", "PolarisConnectionsLogger", "PolarisGenericStrings", "PolarisIGAnimated.react", "PolarisNavLabelDisplayTypeContext", "PolarisNavigationConstants", "PolarisSearchContext.react", "PolarisSearchSubpanelDeferred.react", "PolarisSearchSubpanelLoadingState.react", "emptyFunction", "lazyLoadComponent", "qex", "react", "react-compiler-runtime", "stylex", "useSimplifiedDesktopNav"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = 425,
        d = r("lazyLoadComponent")(r("JSResourceForInteraction")("PolarisActivityFeed.react").__setRef("PolarisSideNavSubpanel.react")),
        m = {
            content: {
                height: "x5yr21d",
                width: "xh8yej3",
                $$css: !0
            },
            root: {
                backgroundColor: "xvbhtw8",
                borderInlineEndColor: "x6usi7g",
                borderInlineEndStyle: "x18b5jzi",
                borderInlineEndWidth: "x1lun4ml",
                borderStartStartRadius: "x15mokao",
                borderStartEndRadius: "xnlwouz",
                borderEndEndRadius: "xpp8er5",
                borderEndStartRadius: "xbiv7yw",
                boxShadow: "xzmilaz",
                boxSizing: "x9f619",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                height: "x1dr59a3",
                overflowY: "x1odjw0f",
                overscrollBehavior: "xish69e",
                paddingTop: "x1y1aw1k",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "xwib8y2",
                paddingInlineStart: "x1c1uobl",
                $$css: !0
            },
            rootNotifications: {
                width: "x1x0by9y",
                $$css: !0
            },
            rootSimpleNav: {
                borderInlineEndWidth: "x128c8uf",
                borderStartStartRadius: "x15mokao",
                borderStartEndRadius: "x1ga7v0g",
                borderEndEndRadius: "x16uus16",
                borderEndStartRadius: "xbiv7yw",
                boxShadow: "x1gnnqk1",
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                paddingInlineStart: "xf7dkkf",
                paddingLeft: null,
                paddingRight: null,
                paddingInlineEnd: "xv54qhq",
                paddingTop: "x1p5oq8j",
                width: "xh8yej3",
                $$css: !0
            },
            searchContent: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                overflowY: "x10wlt62",
                $$css: !0
            }
        };

    function p(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.activeSubpanel;
        if (n === o("PolarisNavigationConstants").NavigationSubpanel.Activity) {
            var a;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = u.jsx(o("PolarisActivityFeedContext.react").PolarisActivityFeedContextProvider, {
                placement: o("PolarisActivityFeedContext.react").ActivityFeedPlacement.SidebarNotificationsPanel,
                children: u.jsx(r("PolarisActivityFeedGlimmersLoadingState.react"), {})
            }), t[0] = a) : a = t[0], a
        } else if (n === o("PolarisNavigationConstants").NavigationSubpanel.Search) {
            var i;
            return t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = u.jsx(o("PolarisSearchContext.react").PolarisSearchContextProvider, {
                closeSearchSubpanel: r("emptyFunction"),
                placement: o("PolarisSearchContext.react").SearchPlacement.SidebarSearchPanel,
                children: u.jsx(r("PolarisSearchSubpanelLoadingState.react"), {})
            }), t[1] = i) : i = t[1], i
        }
        var l;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = {
            height: "100%"
        }, t[2] = l) : l = t[2];
        var s;
        return t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = u.jsx("div", {
            style: l,
            children: u.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                display: "flex",
                height: "100%",
                justifyContent: "center",
                position: "relative",
                children: u.jsx(r("IGDSSpinner.react"), {})
            })
        }), t[3] = s) : s = t[3], s
    }

    function _(t) {
        var n = o("react-compiler-runtime").c(16),
            a = t.activeSubpanel,
            i = t.activityFeedEntrypointRef,
            l = t.closeSubpanel,
            s = t.transitionStyles,
            c = null,
            _ = null,
            f = null,
            g = null,
            h;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (h = r("qex")._("346"), n[0] = h) : h = n[0];
        var y = h,
            C = r("useSimplifiedDesktopNav")();
        e: switch (a) {
            case o("PolarisNavigationConstants").NavigationSubpanel.Activity: {
                f = m.rootNotifications;
                var b;
                n[1] !== i ? (b = y === !0 ? i != null && u.jsx(o("CometRelay").EntryPointContainer, {
                    entryPointReference: i,
                    props: {}
                }) : u.jsx(d, {
                    analyticsContext: o("PolarisConnectionsLogger").CONNECTIONS_CONTAINER_MODULES.newsfeed_you
                }), n[1] = i, n[2] = b) : b = n[2];
                var v;
                n[3] !== b ? (v = u.jsx(o("PolarisActivityFeedContext.react").PolarisActivityFeedContextProvider, {
                    placement: o("PolarisActivityFeedContext.react").ActivityFeedPlacement.SidebarNotificationsPanel,
                    children: b
                }), n[3] = b, n[4] = v) : v = n[4], c = v;
                break e
            }
            case o("PolarisNavigationConstants").NavigationSubpanel.Search: {
                _ = o("PolarisGenericStrings").SEARCH_TEXT, f = m.rootNotifications, g = m.searchContent;
                var S;
                n[5] !== l ? (S = u.jsx(r("PolarisSearchSubpanelDeferred.react"), {
                    closeSubpanel: l,
                    isVisible: !0
                }), n[5] = l, n[6] = S) : S = n[6], c = S
            }
        }
        var R;
        return n[7] !== a || n[8] !== l || n[9] !== c || n[10] !== g || n[11] !== C || n[12] !== f || n[13] !== _ || n[14] !== s ? (R = c === null ? null : u.jsx(r("PolarisNavLabelDisplayTypeContext").Provider, {
            value: "visible",
            children: u.jsxs("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(m.root, f, C && m.rootSimpleNav), {
                children: [C && u.jsx("div", {
                    className: "xdg88n9 x10l6tqk xomnu4r",
                    children: u.jsx(r("IGDSIconButton.react"), {
                        "aria-label": o("PolarisGenericStrings").CLOSE_TEXT,
                        onClick: function() {
                            return l(a)
                        },
                        padding: 0,
                        children: u.jsx(r("IGDSXPanoOutlineIcon.react"), {
                            alt: o("PolarisGenericStrings").CLOSE_TEXT,
                            size: 16
                        })
                    })
                }), u.jsxs(r("PolarisIGAnimated.react").div, {
                    className: (e || (e = r("stylex")))(m.content, g),
                    style: s,
                    children: [_ != null && u.jsx("div", {
                        className: "x1xmf6yo x14z9mp x1e56ztr x1lziwak xz9dl7a x1pic42t xq1608w x13jy36j",
                        children: u.jsx("div", {
                            children: u.jsx(r("IGDSText.react"), {
                                size: "headline2",
                                textAlign: "start",
                                weight: "semibold",
                                children: _
                            })
                        })
                    }), u.jsx(r("CometPlaceholder.react"), {
                        fallback: u.jsx(p, {
                            activeSubpanel: a
                        }),
                        name: "PolarisSideNavSubpanel",
                        children: c
                    })]
                })]
            }))
        }), n[7] = a, n[8] = l, n[9] = c, n[10] = g, n[11] = C, n[12] = f, n[13] = _, n[14] = s, n[15] = R) : R = n[15], R
    }
    l.default = _
}), 98)