__d("PolarisBoostMediaPickerUtils", ["$InternalEnum", "PolarisBoostMediaPickerTabTypeEnum", "PolarisNavigationUtils", "PolarisPromotedPostsLogger", "XPolarisBoostMediaPickerControllerRouteBuilder", "browserHistory_DO_NOT_USE"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
            POST: "post",
            REEL: "reel",
            STORY: "story",
            PARTNER: "partner"
        }),
        s = 3,
        u = 2,
        c = "ig_promote_post_grid",
        d = "ig_promote_story_grid",
        m = "ig_promote_reel_grid",
        p = "ig_promote_partner_grid";

    function _(e, t, n, a, i, l, s) {
        var u;
        n === void 0 && (n = 1), a === void 0 && (a = !1), s === void 0 && (s = !1);
        var c = new(o("PolarisPromotedPostsLogger")).PolarisPromotedPostsLogger({
            entry_point: o("PolarisPromotedPostsLogger").getPolarisBoostEntryPointType(e),
            m_pk: null,
            promote_flow_type: "media_picker",
            waterfall_id: t
        });
        c.logTapEntryPoint();
        var d = r("XPolarisBoostMediaPickerControllerRouteBuilder").buildURL({
            context: e,
            flow_id: t,
            initial_tab_media_type: (u = r("PolarisBoostMediaPickerTabTypeEnum").cast(String(l))) != null ? u : void 0,
            is_ad_campaign: s,
            num_media: n,
            return_path: i != null ? i : o("browserHistory_DO_NOT_USE").getURL(o("browserHistory_DO_NOT_USE").browserHistory)
        });
        a ? o("PolarisNavigationUtils").openURLWithFullPageReload(d) : o("PolarisNavigationUtils").openURL(d)
    }

    function f(t) {
        switch (t) {
            case e.POST:
                return c;
            case e.REEL:
                return m;
            case e.STORY:
                return d;
            case e.PARTNER:
                return p
        }
    }

    function g(e, t) {
        return e.find(function(e) {
            return e.id === t.id
        }) != null
    }

    function h(e, t) {
        return e.filter(function(e) {
            return e.id !== t.id
        })
    }

    function y(e, t) {
        return e.findIndex(function(e) {
            return e.id === t.id
        })
    }

    function C(t) {
        return t === e.POST || t === e.REEL || t === e.STORY ? s : t === e.PARTNER ? u : (function() {
            throw Error("Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " + t)
        })()
    }
    l.BoostMediaType = e, l.IG_PROMOTE_POST_GRID_TYPE = c, l.IG_PROMOTE_STORY_GRID_TYPE = d, l.IG_PROMOTE_REEL_GRID_TYPE = m, l.IG_PROMOTE_PARTNER_GRID_TYPE = p, l.handleMediaPickerButtonClickWithLogging = _, l.getMediaGridType = f, l.findMedia = g, l.filterMedia = h, l.indexOfMedia = y, l.getItemsPerRowForMediaType = C
}), 98)