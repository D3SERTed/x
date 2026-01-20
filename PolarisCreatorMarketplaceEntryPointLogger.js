__d("PolarisCreatorMarketplaceEntryPointLogger", ["IgBrandedContentEventFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "ig_web_creator_marketplace_entrypoint_more_click",
        s = "ig_web_creator_marketplace_entrypoint_more_impression",
        u = "ig_web_creator_marketplace_entrypoint_more_item_click",
        c = "ig_web_creator_marketplace_entrypoint_more_item_impression",
        d = "ig_web_creator_marketplace_entrypoint_profile_click",
        m = "ig_web_creator_marketplace_entrypoint_profile_impression",
        p = "ig_web_hide_creator_marketplace_badge_toggled";

    function _(e, t) {
        if (t != null && t.isEligible) {
            var n = void 0,
                o = void 0;
            try {
                var a = new URL((t == null ? void 0 : t.url) || "https://www.instagram.com"),
                    i = new URLSearchParams(a.search);
                n = i.get("asset_id"), o = i.get("cm_session_id")
            } catch (e) {}
            r("IgBrandedContentEventFalcoEvent").log(function() {
                var r;
                return {
                    event_name: e,
                    extra_data: {
                        asset_id: n != null ? n : "",
                        session_id: o != null ? o : "",
                        url: (r = t == null ? void 0 : t.url) != null ? r : "",
                        with_badge: (t == null ? void 0 : t.shouldShowBadge) === !0 ? "true" : "false"
                    }
                }
            })
        }
    }

    function f(e, t) {
        if (t != null) {
            var n = void 0,
                o = void 0;
            try {
                var a = new URL(t),
                    i = new URLSearchParams(a.search);
                n = i.get("asset_id"), o = i.get("cm_session_id")
            } catch (e) {}
            r("IgBrandedContentEventFalcoEvent").log(function() {
                return {
                    event_name: e,
                    extra_data: {
                        asset_id: n != null ? n : "",
                        session_id: o != null ? o : "",
                        url: t != null ? t : ""
                    }
                }
            })
        }
    }

    function g(e) {
        r("IgBrandedContentEventFalcoEvent").log(function() {
            return {
                event_name: p,
                extra_data: {
                    hide_creator_marketplace_badge: e.toString()
                }
            }
        })
    }
    l.IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_MORE_CLICK = e, l.IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_MORE_IMPRESSION = s, l.IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_MORE_ITEM_CLICK = u, l.IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_MORE_ITEM_IMPRESSION = c, l.IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_PROFILE_CLICK = d, l.IG_WEB_CREATOR_MARKETPLACE_ENTRYPOINT_PROFILE_IMPRESSION = m, l.IG_WEB_HIDE_CREATOR_MARKETPLACE_BADGE_TOGGLED = p, l.logCreatorMarketplaceEntrypointMoreMenuEvent = _, l.logCreatorMarketplaceEntrypointProfileEvent = f, l.logHideCreatorMarketplaceBadgeToggled = g
}), 98)