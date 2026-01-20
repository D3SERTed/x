__d("polarisGetTappableObjectsFromMediaDict", ["PolarisUrlHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "com.instagram.stories.bloks_tappable_stickers.bloks_tappable_no_op.action",
        s = ["story_sliders", "story_questions", "story_countdowns"],
        u = Object.freeze({
            attribution: void 0,
            bloks_app: void 0,
            commentId: void 0,
            customTitle: void 0,
            fallbackType: void 0,
            feedPostShortcode: void 0,
            guideId: void 0,
            guideOwnerId: void 0,
            guideOwnerUsername: void 0,
            guideSlug: void 0,
            guideTitle: void 0,
            height: 0,
            rotation: 0,
            type: "",
            width: 0,
            x: 0,
            y: 0
        });

    function c(e) {
        var t = e.height,
            n = e.rotation,
            r = e.width,
            o = e.x,
            a = e.y;
        return {
            height: t != null ? t : 0,
            rotation: n != null ? n : 0,
            width: r != null ? r : 0,
            x: o != null ? o : 0,
            y: a != null ? a : 0
        }
    }

    function d(e) {
        var t, n;
        return (t = (n = e.story_hashtags) == null ? void 0 : n.map(function(t) {
            var n, r, o;
            return babelHelpers.extends({}, u, c(t), {
                attribution: (n = e.attribution) == null ? void 0 : n.name,
                hashtagId: (r = t.hashtag) == null ? void 0 : r.id,
                hashtagName: (o = t.hashtag) == null ? void 0 : o.name,
                type: "GraphTappableHashtag"
            })
        })) != null ? t : []
    }

    function m(e) {
        var t, n;
        return (t = (n = e.story_guides) == null ? void 0 : n.map(function(t) {
            var n, r, a, i, l, s, d;
            return babelHelpers.extends({}, u, c(t), {
                attribution: (n = e.attribution) == null ? void 0 : n.name,
                guideId: (r = t.guide_summary) == null ? void 0 : r.id,
                guideOwnerId: (a = t.guide_summary) == null ? void 0 : a.owner.pk,
                guideOwnerUsername: (i = t.guide_summary) == null ? void 0 : i.owner.username,
                guideSlug: o("PolarisUrlHelpers").slugify((l = (s = t.guide_summary) == null ? void 0 : s.title) != null ? l : ""),
                guideTitle: (d = t.guide_summary) == null ? void 0 : d.title,
                type: "GraphTappableGuide"
            })
        })) != null ? t : []
    }

    function p(e) {
        var t, n;
        return (t = (n = e.reel_mentions) == null ? void 0 : n.map(function(t) {
            var n, r, o;
            return babelHelpers.extends({}, u, c(t), {
                attribution: (n = e.attribution) == null ? void 0 : n.name,
                mentionFullname: (r = t.user) == null ? void 0 : r.full_name,
                mentionUsername: (o = t.user) == null ? void 0 : o.username,
                type: "GraphTappableMention"
            })
        })) != null ? t : []
    }

    function _(e) {
        var t, n;
        return (t = (n = e.story_polls) == null ? void 0 : n.map(function(t) {
            var n, r, o = (n = t.poll_sticker) != null ? n : {},
                a = o.poll_id,
                i = o.tallies,
                l = o.viewer_can_vote,
                s = o.viewer_vote,
                d = (i != null ? i : [])[0],
                m = (i != null ? i : [])[1];
            return babelHelpers.extends({}, u, c(t), {
                attribution: (r = e.attribution) == null ? void 0 : r.name,
                pollId: a,
                pollOptionA: d.text,
                pollOptionAFontSize: d.font_size,
                pollOptionB: m.text,
                pollOptionBFontSize: m.font_size,
                pollTallies: i == null ? void 0 : i.map(function(e) {
                    var t, n, r;
                    return {
                        count: (t = e.count) != null ? t : 0,
                        font_size: (n = e.font_size) != null ? n : 0,
                        text: (r = e.text) != null ? r : ""
                    }
                }),
                pollViewerCanInteract: l,
                pollViewerVote: s != null ? s : null,
                type: "GraphTappableStoryPoll"
            })
        })) != null ? t : []
    }

    function f(e) {
        var t, n;
        return (t = (n = e.story_locations) == null ? void 0 : n.map(function(t) {
            var n, r, o;
            return babelHelpers.extends({}, u, c(t), {
                attribution: (n = e.attribution) == null ? void 0 : n.name,
                locationId: String((r = t.location) == null ? void 0 : r.pk),
                locationName: (o = t.location) == null ? void 0 : o.name,
                type: "GraphTappableLocation"
            })
        })) != null ? t : []
    }

    function g(e) {
        var t, n;
        return (t = (n = e.story_link_stickers) == null ? void 0 : n.map(function(e) {
            var t, n, r, o, a, i, l;
            return babelHelpers.extends({}, u, {
                height: (t = e.height) != null ? t : 0,
                linkType: (n = e.story_link) == null ? void 0 : n.link_type,
                rotation: (r = e.rotation) != null ? r : 0,
                type: "TappableLink",
                url: (o = e.story_link) == null ? void 0 : o.url,
                width: (a = e.width) != null ? a : 0,
                x: (i = e.x) != null ? i : 0,
                y: (l = e.y) != null ? l : 0
            })
        })) != null ? t : []
    }

    function h(e) {
        var t;
        if ((t = e.visual_comment_reply_sticker_info) != null && t.length) {
            var n, r;
            return (n = (r = e.visual_comment_reply_sticker_info) == null ? void 0 : r.map(function(e) {
                var t, n, r, o, a, i, l;
                return babelHelpers.extends({}, u, {
                    commentId: (t = e.vcr_sticker) == null ? void 0 : t.original_comment_id,
                    feedPostShortcode: (n = e.vcr_sticker) == null ? void 0 : n.original_media_code,
                    height: (r = e.height) != null ? r : 0,
                    rotation: (o = e.rotation) != null ? o : 0,
                    type: "GraphTappableComment",
                    width: (a = e.width) != null ? a : 0,
                    x: (i = e.x) != null ? i : 0,
                    y: (l = e.y) != null ? l : 0
                })
            })) != null ? n : []
        } else return []
    }

    function y(e) {
        var t, n;
        return (t = (n = e.story_feed_media) == null ? void 0 : n.map(function(t) {
            var n;
            return babelHelpers.extends({}, u, c(t), {
                attribution: (n = e.attribution) == null ? void 0 : n.name,
                feedPostShortcode: t.media_code,
                type: t.product_type === "clips" ? "GraphTappableFeedClips" : "GraphTappableFeedMedia"
            })
        })) != null ? t : []
    }

    function C(t) {
        var n, r, o = [],
            a = (n = (r = t.story_anti_bully_stickers) == null ? void 0 : r.map(function(e) {
                var t;
                return babelHelpers.extends({}, u, c(e), {
                    bloks_app: (t = e.anti_bully_sticker) == null ? void 0 : t.bloks_app,
                    type: "BloksTappable"
                })
            })) != null ? n : [];
        return a.concat(o).filter(function(t) {
            return t.bloks_app !== e
        })
    }

    function b(e) {
        var t, n, r;
        return e.story_bloks_stickers === void 0 || ((t = e.story_bloks_stickers) == null ? void 0 : t.length) === 0 ? [] : (n = (r = e.story_bloks_stickers) == null ? void 0 : r.map(function(e) {
            var t, n, r;
            return babelHelpers.extends({}, u, c(e), {
                bloks_app: (t = (n = e.bloks_sticker) == null ? void 0 : n.app_id) != null ? t : "",
                bloks_props: {
                    sticker_data: (r = e.bloks_sticker) == null ? void 0 : r.sticker_data
                },
                type: "BloksSticker"
            })
        })) != null ? n : []
    }

    function v(e) {
        return s.reduce(function(t, n) {
            var r = e[n];
            if (r != null) {
                var o = r.map(function(e) {
                    return babelHelpers.extends({}, u, c(e), {
                        type: "GraphTappableFallback"
                    })
                });
                return [].concat(t, o)
            }
            return t
        }, [])
    }

    function S(e) {
        return e.text_post_share_to_ig_story_stickers == null || e.text_post_share_to_ig_story_stickers.length === 0 ? [] : e.text_post_share_to_ig_story_stickers.map(function(e) {
            var t;
            return babelHelpers.extends({}, u, c(e), {
                type: "GraphTappableTextPostShareSticker",
                url: (t = e.text_post_share_to_ig_story_sticker) == null ? void 0 : t.attribution_url
            })
        })
    }

    function R(e) {
        return [].concat(d(e), m(e), p(e), _(e), f(e), y(e), h(e), v(e), g(e), C(e), b(e), S(e))
    }
    l.default = R
}), 98)