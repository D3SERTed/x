__d("PolarisFeedItemModel", ["PolarisBaseModel", "nullthrows", "polarisFilterUnsupportedNativeFeedItems", "polarisGetFeedItemFromFeedItemDict"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["feedItemType"],
        s = (function(t) {
            function n() {
                return t.apply(this, arguments) || this
            }
            babelHelpers.inheritsLoose(n, t), n.fromNativeResponse = function(a) {
                var t = a.feedItemType,
                    i = babelHelpers.objectWithoutPropertiesLoose(a, e);
                return t === o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.MEDIA_OR_AD ? new n(r("nullthrows")(o("polarisGetFeedItemFromFeedItemDict").getFeedItemFromMediaDict(i))) : t === o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.SUGGESTED_USERS ? new n(r("nullthrows")(o("polarisGetFeedItemFromFeedItemDict").getFeedItemFromSuggestedUsersDict(i))) : t === o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.BLOKS_NETEGO ? new n(o("polarisGetFeedItemFromFeedItemDict").getFeedItemFromBloksNetego(i)) : t === o("polarisFilterUnsupportedNativeFeedItems").SupportedFeedItemType.END_OF_FEED_DEMARCATOR ? new n(o("polarisGetFeedItemFromFeedItemDict").getFeedItemFromEndOfFeedDemarcator(i)) : new n(r("nullthrows")(o("polarisGetFeedItemFromFeedItemDict").getFeedItemFromInFeedStories(i)))
            }, n.fromReduxData = function(t) {
                return new n(t)
            };
            var a = n.prototype;
            return a.toReduxStore = function() {
                return this.data
            }, n
        })(r("PolarisBaseModel"));
    l.default = s
}), 98)