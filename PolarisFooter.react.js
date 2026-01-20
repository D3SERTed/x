__d("PolarisFooter.react", ["cx", "fbt", "BarcelonaLinkBuilder", "CometRelay", "IGCookieSettingsLoggedOutConfig", "IGDSBox.react", "IGDSTextVariants.react", "InstagramSEOCrawlBot", "PolarisExternalLink.react", "PolarisExternalRoutes", "PolarisFastLink.react", "PolarisFooterSEOCrawlingPoolFragment_data.graphql", "PolarisLanguageSwitcher.react", "PolarisLoggedOutCtaClickLogger", "PolarisNavigationStrings", "PolarisRoutes", "PolarisTOSStrings", "PolarisUA", "THXBarcelonaFeedControllerRouteBuilder", "XPolarisMetaVerifiedControllerRouteBuilder", "gkx", "polarisFormatDate", "polarisGetAppPlatform", "react", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c, d = c || (c = o("react")),
        m = {
            link: {
                fontSize: "x1fhwpqd",
                fontWeight: "xz5fbns",
                textDecoration: "x1hl2dhg xb5lr1p",
                textTransform: "x6mezaz",
                $$css: !0
            },
            linkSecondaryText: {
                color: "x1roi4f4",
                $$css: !0
            },
            linkTertiaryText: {
                color: "x1roi4f4",
                $$css: !0
            }
        },
        p = u._( /*BTDS*/ "\u00a9 {year} Instagram", [u._param("year", r("polarisFormatDate")(new Date, "Y"))]),
        _ = u._( /*BTDS*/ "\u00a9 {year} Instagram from Meta", [u._param("year", r("polarisFormatDate")(new Date, "Y"))]);

    function f(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.item,
            a;
        return t[0] !== n.isExternal || t[1] !== n.link || t[2] !== n.name || t[3] !== n.onClick || t[4] !== n.rel ? (a = d.jsx(r("IGDSBox.react"), {
            marginBottom: 3,
            marginEnd: 2,
            marginStart: 2,
            position: "relative",
            children: n.isExternal === !0 ? d.jsx(r("PolarisExternalLink.react"), {
                className: "x1fhwpqd xz5fbns x1hl2dhg xb5lr1p x6mezaz x1roi4f4",
                href: n.link,
                onClick: n.onClick,
                rel: n.rel,
                children: d.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                    color: "secondaryText",
                    children: n.name
                })
            }) : d.jsx(r("PolarisFastLink.react"), {
                href: n.link,
                onClick: n.onClick,
                xstyle: [m.link, m.linkSecondaryText],
                children: d.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                    color: "secondaryText",
                    children: n.name
                })
            })
        }), t[0] = n.isExternal, t[1] = n.link, t[2] = n.name, t[3] = n.onClick, t[4] = n.rel, t[5] = a) : a = t[5], a
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.children,
            r = e.color,
            a = e.variant,
            i;
        return t[0] !== n || t[1] !== r || t[2] !== a ? (i = a === "sidebar" ? d.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: "secondaryText",
            zeroMargin: !0,
            children: n
        }) : d.jsx(o("IGDSTextVariants.react").IGDSTextBody2Emphasized, {
            color: r != null ? r : "link",
            zeroMargin: !0,
            children: n
        }), t[0] = n, t[1] = r, t[2] = a, t[3] = i) : i = t[3], i
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.link_string,
            r = e.url;
        if (r == null || n == null) return null;
        var a;
        return t[0] !== n || t[1] !== r ? (a = d.jsx("div", {
            "data-nosnippet": !0,
            children: d.jsx(f, {
                item: {
                    link: r,
                    name: n
                }
            })
        }), t[0] = n, t[1] = r, t[2] = a) : a = t[2], a
    }

    function y(t) {
        var a, i = o("react-compiler-runtime").c(96),
            l = t.includeLanguageAndCopyright,
            s = t.seoCrawlingPoolQueryData,
            c = t.style,
            p = t.variant,
            y = l === void 0 ? !0 : l,
            C = p === void 0 ? "centered" : p,
            b = (a = o("CometRelay").useFragment(e !== void 0 ? e : e = n("PolarisFooterSEOCrawlingPoolFragment_data.graphql"), s)) == null ? void 0 : a.xfb_seo_crawling_pool,
            v = r("usePolarisPageID")(),
            S = r("IGCookieSettingsLoggedOutConfig").should_show_cookie_settings;
        if (C === "none") return null;
        var R = r("gkx")("3190") === !0,
            L = r("gkx")("1667") === !0,
            E;
        i[0] === Symbol.for("react.memo_cache_sentinel") ? (E = r("XPolarisMetaVerifiedControllerRouteBuilder").buildURL({
            entrypoint: "web_footer"
        }), i[0] = E) : E = i[0];
        var k = E,
            I = r("gkx")("33060") === !0,
            T = r("gkx")("2345") === !0;
        if (C === "centered") {
            var D;
            i[1] === Symbol.for("react.memo_cache_sentinel") ? (D = r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot ? d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").INSTAGRAM_MOBILE_SIGNUP_PATH,
                    name: o("PolarisNavigationStrings").INSTAGRAM_SIGNUP
                }
            }) : null, i[1] = D) : D = i[1];
            var x;
            i[2] === Symbol.for("react.memo_cache_sentinel") ? (x = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").META_ABOUT_SITE_PATH,
                    name: o("PolarisNavigationStrings").META_TEXT
                }
            }), i[2] = x) : x = i[2];
            var $;
            i[3] === Symbol.for("react.memo_cache_sentinel") ? ($ = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").INSTAGRAM_ABOUT_SITE_PATH,
                    name: o("PolarisNavigationStrings").ABOUT_TEXT
                }
            }), i[3] = $) : $ = i[3];
            var P;
            i[4] === Symbol.for("react.memo_cache_sentinel") ? (P = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").INSTAGRAM_PRESS_SITE_PATH,
                    name: o("PolarisNavigationStrings").BLOG_TEXT
                }
            }), i[4] = P) : P = i[4];
            var N;
            i[5] === Symbol.for("react.memo_cache_sentinel") ? (N = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").INSTAGRAM_JOBS_PATH,
                    name: o("PolarisNavigationStrings").JOBS_TEXT
                }
            }), i[5] = N) : N = i[5];
            var M;
            i[6] === Symbol.for("react.memo_cache_sentinel") ? (M = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").INSTAGRAM_HELP_SITE_PATH,
                    name: o("PolarisNavigationStrings").HELP_TEXT
                }
            }), i[6] = M) : M = i[6];
            var w;
            i[7] === Symbol.for("react.memo_cache_sentinel") ? (w = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").INSTAGRAM_API_SITE_PATH,
                    name: o("PolarisNavigationStrings").API_TEXT
                }
            }), i[7] = w) : w = i[7];
            var A, F, O;
            i[8] === Symbol.for("react.memo_cache_sentinel") ? (A = d.jsx(f, {
                item: {
                    link: o("PolarisRoutes").INSTAGRAM_LEGAL_PRIVACY_PATH,
                    name: o("PolarisNavigationStrings").PRIVACY_TEXT
                }
            }), F = I && d.jsx(f, {
                item: {
                    link: o("PolarisRoutes").INSTAGRAM_HEALTH_PRIVACY_PATH,
                    name: o("PolarisNavigationStrings").US_HEALTHY_POLICY_TEXT
                }
            }), O = S && d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").INSTAGRAM_COOKIE_SETTINGS_PATH,
                    name: o("PolarisNavigationStrings").COOKIE_SETTINGS_TEXT
                }
            }), i[8] = A, i[9] = F, i[10] = O) : (A = i[8], F = i[9], O = i[10]);
            var B;
            i[11] === Symbol.for("react.memo_cache_sentinel") ? (B = d.jsx(f, {
                item: {
                    link: o("PolarisRoutes").INSTAGRAM_LEGAL_TERMS_PATH,
                    name: o("PolarisTOSStrings").getTOSString()
                }
            }), i[11] = B) : B = i[11];
            var W;
            i[12] === Symbol.for("react.memo_cache_sentinel") ? (W = d.jsx(f, {
                item: {
                    link: o("PolarisRoutes").LOCATIONS_PATH,
                    name: o("PolarisNavigationStrings").LOCATIONS_TEXT
                }
            }), i[12] = W) : W = i[12];
            var q;
            i[13] !== v ? (q = (o("polarisGetAppPlatform").isAndroid() || o("PolarisUA").isDesktop()) && d.jsx(f, {
                item: {
                    link: o("PolarisRoutes").IG_LITE_CARBON_PATH,
                    name: o("PolarisNavigationStrings").INSTAGRAM_LITE_CARBON_TEXT,
                    onClick: function() {
                        o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("carbon_sideload", "carbon_sideload_footer_link", v)
                    }
                }
            }), i[13] = v, i[14] = q) : q = i[14];
            var U;
            i[15] === Symbol.for("react.memo_cache_sentinel") ? (U = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").META_AI_HOME_PAGE_PATH,
                    name: o("PolarisNavigationStrings").META_AI_HOME_PAGE,
                    rel: null
                }
            }), i[15] = U) : U = i[15];
            var V, H;
            i[16] === Symbol.for("react.memo_cache_sentinel") ? (V = d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("BarcelonaLinkBuilder").getAbsoluteBarcelonaURL(r("THXBarcelonaFeedControllerRouteBuilder").buildUri({}).toString()).toString(),
                    name: "Threads",
                    rel: null
                }
            }), H = r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot ? d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").META_RAY_BAN_SITE_PATH,
                    name: o("PolarisNavigationStrings").META_RAY_BANS_TEXT
                }
            }) : null, i[16] = V, i[17] = H) : (V = i[16], H = i[17]);
            var G;
            i[18] === Symbol.for("react.memo_cache_sentinel") ? (G = d.jsx(f, {
                item: {
                    link: o("PolarisExternalRoutes").FACEBOOK_CONTACT_UPLOADING_AND_NON_USERS,
                    name: o("PolarisNavigationStrings").FACEBOOK_CONTACT_UPLOADING_AND_NON_USERS
                }
            }), i[18] = G) : G = i[18];
            var z;
            i[19] !== k ? (z = d.jsx(f, {
                item: {
                    link: k,
                    name: o("PolarisNavigationStrings").META_VERIFIED_TEXT
                }
            }), i[19] = k, i[20] = z) : z = i[20];
            var j, K;
            i[21] === Symbol.for("react.memo_cache_sentinel") ? (j = R && d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").META_IN_INDONESIA_PATH,
                    name: o("PolarisNavigationStrings").META_IN_INDONESIA_TEXT
                }
            }), K = L && d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisRoutes").SETTLEMENT_AGREEMENT_PATH,
                    name: o("PolarisNavigationStrings").SETTLEMENT_AGGREMENT_TEXT
                }
            }), i[21] = j, i[22] = K) : (j = i[21], K = i[22]);
            var Q = b == null ? void 0 : b.link_string,
                X = b == null ? void 0 : b.url,
                Y;
            i[23] !== Q || i[24] !== X ? (Y = d.jsx(h, {
                link_string: Q,
                url: X
            }), i[23] = Q, i[24] = X, i[25] = Y) : Y = i[25];
            var J = b == null ? void 0 : b.xsite_fb_url_link_string,
                Z = b == null ? void 0 : b.xsite_fb_url,
                ee;
            i[26] !== J || i[27] !== Z ? (ee = d.jsx(h, {
                link_string: J,
                url: Z
            }), i[26] = J, i[27] = Z, i[28] = ee) : ee = i[28];
            var te;
            i[29] === Symbol.for("react.memo_cache_sentinel") ? (te = T && d.jsx(f, {
                item: {
                    isExternal: !0,
                    link: o("PolarisExternalRoutes").CANCEL_SUBSCRIPTION,
                    name: o("PolarisNavigationStrings").CANCEL_SUBSCRIPTION
                }
            }), i[29] = te) : te = i[29];
            var ne;
            i[30] !== q || i[31] !== V || i[32] !== z || i[33] !== Y || i[34] !== ee ? (ne = d.jsx(r("IGDSBox.react"), {
                marginTop: 6,
                position: "relative",
                children: d.jsxs(r("IGDSBox.react"), {
                    direction: "row",
                    justifyContent: "center",
                    position: "relative",
                    wrap: !0,
                    children: [D, x, $, P, N, M, w, A, F, O, B, W, q, U, V, H, G, z, j, K, Y, ee, te]
                })
            }), i[30] = q, i[31] = V, i[32] = z, i[33] = Y, i[34] = ee, i[35] = ne) : ne = i[35];
            var re;
            i[36] !== y ? (re = y === !0 && d.jsxs(r("IGDSBox.react"), {
                direction: "row",
                justifyContent: "center",
                marginBottom: 3,
                marginTop: o("PolarisUA").isMobile() ? 0 : 3,
                position: "relative",
                children: [d.jsx(r("PolarisLanguageSwitcher.react"), {
                    location: "footer",
                    textColor: "secondaryText"
                }), d.jsx(r("IGDSBox.react"), {
                    marginStart: 4,
                    position: "relative",
                    children: d.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                        color: "secondaryText",
                        children: _
                    })
                })]
            }), i[36] = y, i[37] = re) : re = i[37];
            var oe;
            return i[38] !== ne || i[39] !== re ? (oe = d.jsxs(r("IGDSBox.react"), {
                marginBottom: o("PolarisUA").isMobile() ? 3 : 13,
                position: "relative",
                children: [ne, re]
            }), i[38] = ne, i[39] = re, i[40] = oe) : oe = i[40], oe
        }
        var ae = (C !== "sidebar" ? "_ab89" : "") + (C === "slim" ? " _ab8a" : "") + (C === "sidebar" ? " _ab8b" : ""),
            ie = "_ab8c",
            le = "_ab8d _ab8e",
            se;
        i[41] !== C ? (se = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: "https://about.instagram.com/",
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").ABOUT_TEXT
                })
            })
        }), i[41] = C, i[42] = se) : se = i[42];
        var ue;
        i[43] !== C ? (ue = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: "https://help.instagram.com/",
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").HELP_TEXT
                })
            })
        }), i[43] = C, i[44] = ue) : ue = i[44];
        var ce;
        i[45] !== C ? (ce = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: o("PolarisExternalRoutes").INSTAGRAM_PRESS_SITE_PATH,
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").PRESS_TEXT
                })
            })
        }), i[45] = C, i[46] = ce) : ce = i[46];
        var de;
        i[47] !== C ? (de = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: "https://developers.facebook.com/docs/instagram",
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").API_TEXT
                })
            })
        }), i[47] = C, i[48] = de) : de = i[48];
        var me;
        i[49] !== C ? (me = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: o("PolarisExternalRoutes").INSTAGRAM_JOBS_PATH,
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").JOBS_TEXT
                })
            })
        }), i[49] = C, i[50] = me) : me = i[50];
        var pe, _e;
        i[51] !== C ? (pe = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: "/legal/privacy/",
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").PRIVACY_TEXT
                })
            })
        }), _e = I && d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: o("PolarisRoutes").INSTAGRAM_HEALTH_PRIVACY_PATH,
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").US_HEALTHY_POLICY_TEXT
                })
            })
        }), i[51] = C, i[52] = pe, i[53] = _e) : (pe = i[52], _e = i[53]);
        var fe = "_ab8f",
            ge = "_ab8g _ab8h",
            he;
        i[54] === Symbol.for("react.memo_cache_sentinel") ? (he = o("PolarisTOSStrings").getTOSString(), i[54] = he) : he = i[54];
        var ye;
        i[55] !== C ? (ye = d.jsx("li", {
            className: fe,
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: ge,
                href: "/legal/terms/",
                children: d.jsx(g, {
                    variant: C,
                    children: he
                })
            })
        }), i[55] = C, i[56] = ye) : ye = i[56];
        var Ce;
        i[57] !== C ? (Ce = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: o("PolarisRoutes").LOCATIONS_PATH,
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").LOCATIONS_TEXT
                })
            })
        }), i[57] = C, i[58] = Ce) : Ce = i[58];
        var be = C === "sidebar" ? "sidebar" : "footer",
            ve = C === "sidebar" ? "link" : "dropdown",
            Se;
        i[59] === Symbol.for("react.memo_cache_sentinel") ? (Se = [m.link, m.linkTertiaryText], i[59] = Se) : Se = i[59];
        var Re;
        i[60] !== C ? (Re = C === "sidebar" ? d.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: "secondaryText",
            zeroMargin: !0,
            children: u._( /*BTDS*/ "Language")
        }) : null, i[60] = C, i[61] = Re) : Re = i[61];
        var Le;
        i[62] !== be || i[63] !== ve || i[64] !== Re ? (Le = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisLanguageSwitcher.react"), {
                location: be,
                useCurrentLanguageLabel: !1,
                variant: ve,
                xstyle: Se,
                children: Re
            })
        }), i[62] = be, i[63] = ve, i[64] = Re, i[65] = Le) : Le = i[65];
        var Ee;
        i[66] !== C ? (Ee = d.jsx(g, {
            variant: C,
            children: o("PolarisNavigationStrings").META_VERIFIED_TEXT
        }), i[66] = C, i[67] = Ee) : Ee = i[67];
        var ke;
        i[68] !== k || i[69] !== Ee ? (ke = d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: k,
                children: Ee
            })
        }), i[68] = k, i[69] = Ee, i[70] = ke) : ke = i[70];
        var Ie;
        i[71] !== C ? (Ie = r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot ? d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: o("PolarisExternalRoutes").META_RAY_BAN_SITE_PATH,
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").META_RAY_BANS_TEXT
                })
            })
        }) : null, i[71] = C, i[72] = Ie) : Ie = i[72];
        var Te;
        i[73] !== C ? (Te = T && d.jsx("li", {
            className: "_ab8f",
            children: d.jsx(r("PolarisExternalLink.react"), {
                className: "_ab8g",
                href: o("PolarisExternalRoutes").CANCEL_SUBSCRIPTION,
                children: d.jsx(g, {
                    variant: C,
                    children: o("PolarisNavigationStrings").CANCEL_SUBSCRIPTION
                })
            })
        }), i[73] = C, i[74] = Te) : Te = i[74];
        var De;
        i[75] !== de || i[76] !== me || i[77] !== pe || i[78] !== _e || i[79] !== ye || i[80] !== Ce || i[81] !== Le || i[82] !== ke || i[83] !== Ie || i[84] !== Te || i[85] !== se || i[86] !== ue || i[87] !== ce ? (De = d.jsx("nav", {
            className: ie,
            children: d.jsxs("ul", {
                className: le,
                children: [se, ue, ce, de, me, pe, _e, ye, Ce, Le, ke, Ie, Te]
            })
        }), i[75] = de, i[76] = me, i[77] = pe, i[78] = _e, i[79] = ye, i[80] = Ce, i[81] = Le, i[82] = ke, i[83] = Ie, i[84] = Te, i[85] = se, i[86] = ue, i[87] = ce, i[88] = De) : De = i[88];
        var xe;
        i[89] !== C ? (xe = d.jsx("span", {
            className: "_ab8i",
            children: d.jsx(g, {
                color: "secondaryText",
                variant: C,
                children: _
            })
        }), i[89] = C, i[90] = xe) : xe = i[90];
        var $e;
        return i[91] !== c || i[92] !== De || i[93] !== xe || i[94] !== ae ? ($e = d.jsxs("div", {
            className: ae,
            "data-testid": void 0,
            style: c,
            children: [De, xe]
        }), i[91] = c, i[92] = De, i[93] = xe, i[94] = ae, i[95] = $e) : $e = i[95], $e
    }
    l.default = y
}), 226)