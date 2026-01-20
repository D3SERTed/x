__d("PolarisNormalizeEndOfFeedDemarcator", ["PolarisFeedHelpers", "PolarisFeedTypes", "PolarisNormalizeInFeedStories", "normalizr", "polarisAdMediaItemSchema", "polarisNormalizeBloksNetego", "polarisNormalizeMediaDicts", "polarisNormalizeSuggestedUsers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["group_set"],
        s, u = new(s = o("normalizr")).schema.Array(new s.schema.Object({
            ad: o("polarisAdMediaItemSchema").adMediaItemSchema,
            bloks_netego: o("polarisNormalizeBloksNetego").bloksNetegoSchema,
            media_or_ad: o("polarisNormalizeMediaDicts").mediaDictSchema,
            stories_netego: r("PolarisNormalizeInFeedStories"),
            suggested_users: o("polarisNormalizeSuggestedUsers").suggestedUsersSchema
        })),
        c = new s.schema.Entity("groups", {
            feedItems: u
        }, {
            processStrategy: function(t) {
                var e = t.feed_items,
                    n = t.id,
                    r = t.next_max_id,
                    a = t.pagination_source;
                return {
                    feedItems: o("PolarisFeedHelpers").preprocessAndFilterFeedItems(e),
                    id: n,
                    nextMaxID: r,
                    paginationSource: o("PolarisFeedTypes").PaginationSource.cast(a)
                }
            }
        }),
        d = new s.schema.Entity("endOfFeedDemarcator", {
            groups: [c]
        }, {
            processStrategy: function(n) {
                var t = n.group_set,
                    r = babelHelpers.objectWithoutPropertiesLoose(n, e),
                    o = t != null ? t : {},
                    a = o.active_group_id,
                    i = o.groups;
                return babelHelpers.extends({}, r, {
                    activeGroupId: a,
                    groups: i
                })
            }
        });
    l.groupSchema = c, l.endOfFeedDemarcatorSchema = d
}), 98)