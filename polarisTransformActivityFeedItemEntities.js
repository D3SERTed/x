__d("polarisTransformActivityFeedItemEntities", ["polarisTransformEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return {
            items: r("polarisTransformEntities")(e != null ? e : {}, s)
        }
    }

    function s(e) {
        var t, n, r, o, a, i, l, s, c, d, m, p, _, f, g, h, y, C, b, v, S, R, L, E = (t = e.args) == null ? void 0 : t.profile_id;
        return {
            args: {
                actions: (n = e.args) == null ? void 0 : n.actions,
                channel_id: (r = e.args) == null || (r = r.extra) == null ? void 0 : r.channel_id,
                clicked: (o = e.args) == null ? void 0 : o.clicked,
                destination: (a = e.args) == null ? void 0 : a.destination,
                icon_url: (i = e.args) == null ? void 0 : i.icon_url,
                inline_follow: (l = e.args) == null ? void 0 : l.inline_follow,
                latest_reel_media: (s = e.args) == null ? void 0 : s.latest_reel_media,
                latest_reel_seen_time: (c = e.args) == null ? void 0 : c.latest_reel_seen_time,
                links: (d = e.args) == null ? void 0 : d.links,
                media: (m = e.args) == null ? void 0 : m.media,
                profile_id: E != null ? String(E) : E,
                profile_image: (p = e.args) == null ? void 0 : p.profile_image,
                profile_image_destination: (_ = e.args) == null ? void 0 : _.profile_image_destination,
                rich_text: (f = e.args) == null ? void 0 : f.rich_text,
                second_icon_url: (g = e.args) == null ? void 0 : g.second_icon_url,
                second_profile_image: (h = e.args) == null ? void 0 : h.second_profile_image,
                text: (y = (C = e.args) == null ? void 0 : C.text) != null ? y : "",
                tip_id: (b = e.args) == null || (b = b.extra) == null ? void 0 : b.tip_id,
                users: (v = (S = e.args) == null ? void 0 : S.users) != null ? v : []
            },
            counts: e.counts,
            pk: e.pk,
            story_type: e.story_type,
            timestamp: (R = (L = e.args) == null ? void 0 : L.timestamp) != null ? R : 0,
            type: e.type,
            user: u(e.args)
        }
    }

    function u(e) {
        return {
            fullName: (e == null ? void 0 : e.full_name) || "",
            id: String((e == null ? void 0 : e.profile_id) || ""),
            profilePictureUrl: (e == null ? void 0 : e.profile_image) || "",
            username: (e == null ? void 0 : e.profile_name) || ""
        }
    }
    l.default = e
}), 98)