__d("polarisFeedDedupeIdsResolver", ["filterNulls", "polarisFeedDedupeIdsResolver.graphql", "relay-runtime/store/ResolverFragments"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        var a, i = o("relay-runtime/store/ResolverFragments").readFragment(e !== void 0 ? e : e = n("polarisFeedDedupeIdsResolver.graphql"), t),
            l = new Set,
            s = [],
            u = [],
            c = (a = i.edges) == null || (a = a.filter(function(e) {
                var t, n, r = e.node;
                return !((t = i.unfollowed_users) != null && t.includes((n = r.media) == null || (n = n.user) == null ? void 0 : n.pk))
            })) == null ? void 0 : a.filter(function(e, t) {
                var n, r, o, a, i, c = e.node,
                    d = (n = (r = (o = c.media) == null ? void 0 : o.id) != null ? r : (a = c.ad) == null ? void 0 : a.ad_id) != null ? n : (i = c.explore_story) == null || (i = i.media) == null ? void 0 : i.id;
                if (d == null) return !0;
                var m = l.has(d);
                if (m && c.ad != null) {
                    var p, _, f, g;
                    s.push({
                        ad_id: (p = (_ = c.ad) == null ? void 0 : _.ad_id) != null ? p : "",
                        index: t,
                        tracking_token: (f = (g = c.ad) == null ? void 0 : g.tracking_token) != null ? f : ""
                    })
                } else m && c.media != null && u.push({
                    id: c.media.id,
                    index: t
                });
                return l.add(d), !m
            }).map(function(e) {
                var t, n = e.node;
                if (n == null) return null;
                var r = n.abra_icebreakers_in_feed_unit,
                    o = n.ad,
                    a = n.ad4ad_in_webfeed,
                    i = n.bloks_netego,
                    l = n.end_of_feed_demarcator,
                    s = n.explore_story,
                    u = n.media,
                    c = n.stories_netego,
                    d = n.suggested_users;
                if (u != null) {
                    var m;
                    return {
                        media: {
                            brs_severity: u.brs_severity,
                            id: u.id,
                            view_state_item_type: (m = u.view_state_item_type) != null ? m : 0
                        }
                    }
                }
                if ((o == null ? void 0 : o.ad_id) != null && (o == null || (t = o.items) == null ? void 0 : t[0]) != null) {
                    var p, _;
                    return {
                        ad: {
                            ad_id: o.ad_id,
                            brs_threshold: o.brs_threshold,
                            global_position: o.global_position,
                            id: o.items[0].id,
                            post_gap_to_previous_ad: Number((p = o.items[0].item_client_gap_rules) == null ? void 0 : p.post_gap_to_previous_ad),
                            tracking_token: o.tracking_token,
                            view_state_item_type: (_ = o == null ? void 0 : o.view_state_item_type) != null ? _ : 0
                        }
                    }
                }
                if (s != null && s.media != null) {
                    var f, g;
                    return {
                        explore_story: {
                            brs_severity: (f = s.media) == null ? void 0 : f.brs_severity,
                            id: s.media.id,
                            view_state_item_type: (g = s.view_state_item_type) != null ? g : 0
                        }
                    }
                }
                if (l != null) return {
                    end_of_feed_demarcator: {
                        id: l.id
                    }
                };
                if (c != null) return {
                    stories_netego: {
                        id: c.id
                    }
                };
                if (d != null) {
                    var h;
                    return {
                        suggested_users: {
                            id: d.id,
                            type: (h = d.type) != null ? h : 0
                        }
                    }
                }
                return i != null ? {
                    bloks_netego: {
                        id: i.id,
                        payload: i.payload
                    }
                } : r != null ? {
                    abra_icebreakers_in_feed_unit: {
                        id: r.id
                    }
                } : a != null ? {
                    ad4ad_in_webfeed: {
                        id: a.id
                    }
                } : null
            });
        return {
            dedupedItems: r("filterNulls")(c),
            duplicateAdIds: Array.from(s),
            duplicateOrganicIds: Array.from(u)
        }
    }
    l.client__feedDedupedIds = s
}), 98)