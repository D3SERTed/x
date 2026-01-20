__d("polarisNavigationSelectors", ["IGRouter_DO_NOT_USE.react", "PolarisNavigationActionConstants", "PolarisUA", "isStringNullOrEmpty", "justknobx", "memoize", "nullthrows", "polarisUserSelectors", "qex", "reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "hidenav",
        s = function(t) {
            var e = o("polarisUserSelectors").getViewer__DEPRECATED(t);
            return c(t.navigation.displayedRoute, e && e.username)
        },
        u = o("reselect").createSelector(function(e) {
            return e.navigation.displayedRoute
        }, function(e) {
            return e.navigation.route
        }, function(e, t) {
            return e != null && t != null ? e !== t : !1
        });

    function c(e, t) {
        return e == null ? "Home" : /^\/accounts\/activity|^\/notifications/.test(e) ? "Activity" : /^\/accounts\//.test(e) && !/^\/accounts\/registered\//.test(e) || /^\/u\/profile\//.test(e) ? "Profile" : /^\/a\/r\//.test(e) ? "Camera" : /^(\/u)?\/direct/.test(e) ? "Direct" : /^\/explore\/people\//.test(e) ? "ExplorePeople" : /^\/explore/.test(e) || /^\/popular/.test(e) ? "Explore" : t != null && t !== "" && e.startsWith("/" + t + "/") ? "Profile" : /\/(p|tv|reel)\/[a-zA-Z0-9\-_]+/.test(e) ? "Post" : /^\/reels\/|^\/videos\//.test(e) ? "Reels" : "Home"
    }

    function d(e, t, n) {
        switch (c(e, t)) {
            case "Activity":
                return o("PolarisNavigationActionConstants").NAVIGATION_SECTION_ACTIVITY;
            case "Camera":
                return o("PolarisNavigationActionConstants").NAVIGATION_SECTION_CAMERA;
            case "Profile":
                return o("PolarisNavigationActionConstants").NAVIGATION_SECTION_OWN_PROFILE;
            case "Explore":
                return o("PolarisNavigationActionConstants").NAVIGATION_SECTION_SEARCH_EXPLORE;
            case "Post":
                return n;
            case "Direct":
                return o("PolarisNavigationActionConstants").NAVIGATION_SECTION_DIRECT;
            case "Reels":
                return o("PolarisNavigationActionConstants").NAVIGATION_SECTION_REELS;
            case "Home":
            default:
                return o("PolarisNavigationActionConstants").NAVIGATION_SECTION_HOME
        }
    }

    function m(e) {
        return e.navigation.navSelection
    }
    var p = r("memoize")(function() {
        return [{
            deeplinks: {
                android: "/_n/news",
                ios: "news"
            },
            path: "/accounts/activity"
        }, {
            deeplinks: {
                android: "/_n/news",
                ios: "news"
            },
            path: "/notifications"
        }, {
            deeplinks: {
                android: "/_n/mainfeed",
                ios: "mainfeed"
            },
            path: "/your_activity"
        }, {
            deeplinks: {
                android: "/_n/findfriends",
                ios: "find_friends"
            },
            path: "/explore/people"
        }, {
            deeplinks: {
                android: "/_n/direct-inbox",
                ios: "direct-inbox"
            },
            path: "/linking/direct-inbox"
        }, {
            deeplinks: {
                android: "/_n/profile",
                ios: "profile"
            },
            path: "/linking/me"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/explore/tags/" + r("nullthrows")(t.tag)
                },
                ios: function(t) {
                    return "tag?name=" + r("nullthrows")(t.tag)
                }
            },
            path: "/explore/tags/:tag"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/_n/shop/products/" + r("nullthrows")(t.query)
                },
                ios: function(t) {
                    return "shopping_home?destination=product_serp&query=" + r("nullthrows")(t.query) + "&title=" + r("nullthrows")(t.query) + "&prior_module=shopping_search_SEO"
                }
            },
            path: "/shop/products/:query"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/explore/locations/" + r("nullthrows")(t.id)
                },
                ios: function(t) {
                    return "location?id=" + r("nullthrows")(t.id)
                }
            },
            path: "/explore/locations/:id"
        }, {
            deeplinks: {
                android: "/_n/explore",
                ios: "explore"
            },
            path: "/explore"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/p/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "media?id=" + r("nullthrows")(t.postId)
                }
            },
            path: "/p/:shortcode"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/p/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "media?id=" + r("nullthrows")(t.postId)
                }
            },
            exclude: "/tv/(upload|drafts)",
            path: "/tv/:shortcode"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/" + r("nullthrows")(t.username) + "/p/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "media?username=" + r("nullthrows")(t.username) + "&id=" + r("nullthrows")(t.postId)
                }
            },
            path: "/:username/p/:shortcode"
        }, {
            deeplinks: {
                android: function(t) {
                    return r("qex")._("611") === !0 ? "/" + r("nullthrows")(t.username) + "/reel/" + r("nullthrows")(t.shortcode) : ""
                },
                ios: function(t) {
                    return "media?username=" + r("nullthrows")(t.username) + "&id=" + r("nullthrows")(t.postId)
                }
            },
            path: "/:username/reel/:shortcode"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/" + r("nullthrows")(t.username) + "/p/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "media?username=" + r("nullthrows")(t.username) + "&id=" + r("nullthrows")(t.postId)
                }
            },
            path: "/:username/p/:shortcode/:slug"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/" + r("nullthrows")(t.username) + "/reel/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "media?username=" + r("nullthrows")(t.username) + "&id=" + r("nullthrows")(t.postId)
                }
            },
            path: "/:username/reel/:shortcode/:slug"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/" + r("nullthrows")(t.username) + "/p/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "media?username=" + r("nullthrows")(t.username) + "&id=" + r("nullthrows")(t.postId)
                }
            },
            path: "/p/:shortcode/:slug"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/" + r("nullthrows")(t.username) + "/reel/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "media?username=" + r("nullthrows")(t.username) + "&id=" + r("nullthrows")(t.postId)
                }
            },
            path: "/reel/:shortcode/:slug"
        }, {
            deeplinks: {
                android: "/hacked",
                ios: "/hacked"
            },
            exact: !0,
            path: "/hacked/"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/_u/" + r("nullthrows")(t.username)
                },
                ios: function(t) {
                    return "user?username=" + r("nullthrows")(t.username)
                }
            },
            path: "/:username/(posts|feed|reels|tagged|reposts)"
        }, {
            deeplinks: {
                android: function(t) {
                    return "guide?id=" + r("nullthrows")(t.guide_id)
                },
                ios: function(t) {
                    return "guide?id=" + r("nullthrows")(t.guide_id)
                }
            },
            exact: !0,
            path: "/:username/guide/:slug/:guide_id/"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/" + r("nullthrows")(t.username) + "/profilecard"
                },
                ios: function(t) {
                    return "user?username=" + r("nullthrows")(t.username)
                }
            },
            exact: !0,
            path: "/:username/profilecard"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/_u/" + r("nullthrows")(t.username)
                },
                ios: function(t) {
                    return "user?username=" + r("nullthrows")(t.username)
                }
            },
            exact: !0,
            path: "/:username"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/reels/videos/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "clips_home?id=" + r("nullthrows")(t.postId)
                }
            },
            exclude: "/reel/(upload|drafts)",
            path: "/reel/:shortcode"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/reels/videos/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "clips_home?id=" + r("nullthrows")(t.postId)
                }
            },
            exact: !0,
            path: "/reels/:shortcode"
        }, {
            deeplinks: {
                android: function(t) {
                    return '/_n/shopping_bag?entry_point="web"'
                },
                ios: function(t) {
                    return '/_n/shopping_bag?entry_point="web"'
                }
            },
            exact: !0,
            path: "/shop/bag/"
        }, {
            deeplinks: {
                android: function(t) {
                    return '/_n/shopping_bag?entry_point="web"&merchant_igid=' + r("nullthrows")(t.merchant_id)
                },
                ios: function(t) {
                    return '/_n/shopping_bag?entry_point="web"&merchant_igid=' + r("nullthrows")(t.merchant_id)
                }
            },
            exact: !0,
            path: "/shop/bag/:merchant_id/"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/stories/" + r("nullthrows")(t.username) + "/" + r("nullthrows")(t.shortcode)
                },
                ios: function(t) {
                    return "/stories/" + r("nullthrows")(t.username) + "/" + r("nullthrows")(t.shortcode)
                }
            },
            exact: !0,
            exclude: "/stories/highlights/:shortcode",
            path: "/stories/:username/:shortcode"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/stories/" + r("nullthrows")(t.username)
                },
                ios: function(t) {
                    return "/stories/" + r("nullthrows")(t.username)
                }
            },
            exact: !0,
            path: "/stories/:username"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/s/" + r("nullthrows")(t.highlight_code)
                },
                ios: function(t) {
                    return "/s/" + r("nullthrows")(t.highlight_code)
                }
            },
            exact: !0,
            path: "/s/:highlight_code"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/s/" + r("nullthrows")(t.highlight_code)
                },
                ios: function(t) {
                    return "/s/" + r("nullthrows")(t.highlight_code)
                }
            },
            exact: !0,
            path: "/stories/highlights/:highlight_code"
        }, {
            deeplinks: {
                android: "/account_recovery/start",
                ios: "/account_recovery/start"
            },
            exact: !0,
            path: "/account_recovery/start"
        }, {
            deeplinks: {
                android: "/account_recovery",
                ios: "/account_recovery"
            },
            exact: !0,
            path: "/account_recovery/deeplink"
        }, {
            deeplinks: {
                android: function(t) {
                    return "/popular/" + r("nullthrows")(t.keyword)
                },
                ios: function(t) {
                    return "/popular/" + r("nullthrows")(t.keyword)
                }
            },
            path: "/popular/:keyword"
        }]
    });

    function _(e, t) {
        if (e.params.shortcode != null && e.params.shortcode !== "") {
            var n = t.filter(function(t) {
                return t.code === e.params.shortcode
            }).first();
            if (n) return n.id
        }
        return null
    }

    function f(e) {
        var t = e.catchIndividualLinkErrorsGracefully,
            n = t === void 0 ? !1 : t,
            o = e.deepLinkPostID,
            a = e.displayedRoute,
            i = e.maybePath,
            l = r("isStringNullOrEmpty")(i) ? a : i;
        if (!r("isStringNullOrEmpty")(l)) try {
            var s = C(l),
                u = s.config,
                c = s.match;
            if (u && c) {
                var d, m;
                o != null && (c.params.postId = o);
                var p = {},
                    _ = {};
                try {
                    p.path = y(u.deeplinks.android, c)
                } catch (e) {
                    p.error = e, p.path = h.android
                }
                try {
                    _.path = y(u.deeplinks.ios, c)
                } catch (e) {
                    _.error = e, _.path = h.ios
                }
                var f = p.error != null && _.error != null,
                    g = (p.error != null || _.error != null) && !n;
                if (f || g) {
                    var b;
                    throw (b = p.error) != null ? b : _.error
                }
                return {
                    android: (d = p.path) != null ? d : h.android,
                    ios: (m = _.path) != null ? m : h.ios,
                    originalPath: l
                }
            }
        } catch (e) {
            return h
        }
        return h
    }

    function g(e, t, n) {
        return function(o) {
            var a = r("isStringNullOrEmpty")(o) ? t : o;
            if (!r("isStringNullOrEmpty")(a)) try {
                var i = C(a),
                    l = i.config,
                    s = i.match;
                if (l && s) {
                    var u = n != null ? n : _(s, e);
                    return u != null && (s.params.postId = u), {
                        android: y(l.deeplinks.android, s),
                        ios: y(l.deeplinks.ios, s),
                        originalPath: a
                    }
                }
            } catch (e) {
                return h
            }
            return h
        }
    }
    var h = {
        android: "/_n/mainfeed",
        ios: "mainfeed",
        originalPath: "/"
    };

    function y(e, t) {
        return typeof e == "string" ? e : e(t.params)
    }

    function C(e) {
        for (var t of p()) {
            var n = o("IGRouter_DO_NOT_USE.react").igMatchPath(e, {
                    exact: t.exact,
                    path: t.path
                }),
                r = t.exclude != null && t.exclude !== "" ? o("IGRouter_DO_NOT_USE.react").igMatchPath(e, {
                    exact: t.exact,
                    path: t.exclude
                }) : null;
            if (n && !r) return {
                config: t,
                match: n
            }
        }
        return {
            config: null,
            match: null
        }
    }

    function b(e) {
        var t;
        return (t = e.navigation) == null ? void 0 : t.pageIdentifier
    }

    function v(e) {
        var t = e.navigation.entrypoint;
        return t.length > 0 ? e.navigation.entrypoint[0] : null
    }

    function S(e) {
        var t;
        return (t = e.navigation) == null ? void 0 : t.isDesktopNavMenuOpen
    }

    function R(e) {
        var t;
        return (t = e.navigation) == null ? void 0 : t.isDirectDropdownOpen
    }

    function L(e) {
        var t;
        return (t = e.navigation) == null ? void 0 : t.isLiveCreationModalOpen
    }

    function E(t) {
        var n;
        return o("PolarisUA").isMobile() && r("justknobx")._("306") === !0 && ((n = t.navigation.initialQueryParams) == null ? void 0 : n[e]) === "1"
    }

    function k(e) {
        var t;
        return (t = e.navigation.pageViewCount) != null ? t : 1
    }
    l.selectRouteType = s, l.isRouteLoading = u, l.getInitialNavSelection = d, l.getCurrentNavSelection = m, l.resolveRouteToDeepLink = f, l.resolvePathToDeepLink = g, l.selectPageIdentifier = b, l.getEntrypoint = v, l.getIsDesktopNavMenuOpen = S, l.getIsDirectDropdownOpen = R, l.getIsLiveCreationModalOpen = L, l.getHideNavQueryParam = E, l.getPageViewCount = k
}), 98)