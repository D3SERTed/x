__d("PolarisContainerModuleUtils", ["PolarisMediaChainingPageConstants"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "unknown";

    function s(t) {
        switch (t) {
            case "feedPage":
            case "feed":
                return "feed_timeline";
            case "followingFeedPage":
                return "feed_timeline_following";
            case "favoritesFeedPage":
                return "feed_timeline_favorites";
            case "pastPostsFeedPage":
                return "feed_timeline_older";
            case "feedPageModal":
                return "feed_post_modal";
            case "postPage":
                return "single_post";
            case "selfProfilePageModal":
            case "profilePageModal":
                return "media_view_profile";
            case "StoriesPage":
                return "reel_feed_timeline";
            case "reelsTab":
                return "reels_tab";
            case "exploreLandingPageModal":
                return "explore_post_modal";
            case o("PolarisMediaChainingPageConstants").MEDIA_CHAINING_ANALYTICS_CONTEXT:
                return "feed_contextual_chain";
            case "exploreLandingPage":
                return "explore_popular";
            case "tagPageModal":
                return "feed_contextual_hashtag";
            case "locationPage":
                return "feed_location";
            case "locationPageModal":
                return "feed_contextual_location";
            case "ProductDetailsPage":
                return "instagram_shopping_pdp";
            case "profilePage":
                return "profile";
            case "selfProfilePage":
                return "self_profile";
            case "KeywordSearchExplorePage":
            case "keywordSearchExplorePageModal":
                return "feed_keyword";
            case "adsActivityFeed":
            case "adsSettingsPage":
            case "adsActivity":
                return "settings_ad_activity";
            case "single_feed_profile":
                return "single_feed_profile";
            case "live_profile":
                return "live_profile";
            case "live_feed_timeline":
                return "live_feed_timeline";
            case "mobileAllCommentsPage":
                return "comments_feed_timeline";
            case "ExploreSERPPage":
            case "ExploreSERPPageModal":
                return "serp_top";
            default:
                return e
        }
    }
    l.UNKNOWN_CONTAINER_MODULE = e, l.getContainerModule = s
}), 98)