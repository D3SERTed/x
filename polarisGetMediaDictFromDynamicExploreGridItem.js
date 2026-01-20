__d("polarisGetMediaDictFromDynamicExploreGridItem", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = ["channel_id", "channel_type", "column", "comment_count", "item_type", "items", "like_count", "media", "row"];

    function l(t) {
        var n = t.channel_id,
            r = t.channel_type,
            o = t.column,
            a = t.comment_count,
            i = t.item_type,
            l = t.items,
            s = t.like_count,
            u = t.media,
            c = t.row,
            d = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return d
    }
    i.default = l
}), 66)