__d("polarisNormalizeMediaDicts", ["PolarisMediaModel", "normalizr", "polarisNormalizeComments", "polarisNormalizeUserDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["coauthor_producers", "comments", "facepile_top_likers", "likers", "mediaId", "owner", "preview_comments", "story_slider_voter_infos", "user", "usertag_infos_dict", "viewers"],
        s;

    function u(t) {
        var n = t.coauthor_producers,
            r = t.comments,
            o = t.facepile_top_likers,
            a = t.likers,
            i = t.mediaId,
            l = t.owner,
            s = t.preview_comments,
            u = t.story_slider_voter_infos,
            c = t.user,
            d = t.usertag_infos_dict,
            m = t.viewers,
            p = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return p
    }
    var c = new(o("normalizr")).schema.Object({
            user: (s = o("polarisNormalizeUserDicts")).userDictSchema
        }),
        d = new(o("normalizr")).schema.Object({
            voters: [c]
        }),
        m = new(o("normalizr")).schema.Entity("mediaDicts", {
            comments: [o("polarisNormalizeComments").commentSchema],
            facepile_top_likers: [s.userDictSchema],
            groupObject: s.userDictSchema,
            preview_comments: [o("polarisNormalizeComments").commentSchema],
            story_slider_voter_infos: [d],
            user: s.userDictSchema,
            usertags: {
                in: [{
                    user: s.userDictSchema
                }]
            },
            viewers: [s.userDictSchema]
        }, {
            idAttribute: function(t) {
                return String(t.id).split("_")[0]
            },
            processStrategy: function(t) {
                var e, n = new(r("PolarisMediaModel"))(t),
                    o = [].concat((e = t.facepile_top_likers) != null ? e : []);
                return babelHelpers.extends({}, t, {
                    groupObject: t.group,
                    id: n.getPostId(),
                    likers: o,
                    mediaId: t.id,
                    owner: t.owner,
                    usertag_infos_dict: t.usertags
                })
            }
        });

    function p(e) {
        return o("normalizr").normalize(e, [m])
    }
    l.extractMediaDict = u, l.mediaDictSchema = m, l.normalizeMediaDicts = p
}), 98)