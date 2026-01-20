__d("PolarisLoggedOutIntentDialogIllustrations.react", ["fbt", "ix", "IGCoreImage.react", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = s._( /*BTDS*/ "Illustration of see all posts upsell"),
        m = s._( /*BTDS*/ "Illustration of see this story upsell");

    function p(e) {
        switch (e) {
            case "followed_by_list":
            case "follows_list":
            case "profile_post_count":
            case "follow":
                return c.jsx(r("IGCoreImage.react"), {
                    alt: d,
                    src: {
                        dark: u("841182"),
                        light: u("841184")
                    }
                });
            case "direct":
            case "post_likers":
            case "view_profile_story":
                return c.jsx(r("IGCoreImage.react"), {
                    alt: m,
                    src: {
                        dark: u("841186"),
                        light: u("841188")
                    }
                });
            case "post_share":
            case "profile_feed_tab":
            case "profile_reels_tab":
            case "profile_reels_impression_limit":
            case "profile_reel":
            case "profile_tagged_tab":
            case "profile_post":
            case "profile_posts_impression_limit":
            case "location_posts_impression_limit":
            case "page_impression_limit":
            case "post_chaining_impression_limit":
            case "private_post_chaining_impression_limit":
                return c.jsx(r("IGCoreImage.react"), {
                    alt: m,
                    src: {
                        dark: u("841174"),
                        light: u("841176")
                    }
                });
            case "post_comment_reply":
            case "post_feedback_save":
            case "post_feedback_like":
                return c.jsx(r("IGCoreImage.react"), {
                    alt: m,
                    src: {
                        dark: u("841178"),
                        light: u("841180")
                    }
                });
            case "post_comment_view_all":
            case "post_feedback_comment":
                return c.jsx(r("IGCoreImage.react"), {
                    alt: m,
                    src: {
                        dark: u("841170"),
                        light: u("841172")
                    }
                })
        }
    }
    p.displayName = p.name + " [from " + i.id + "]", l.LOX_UPSELL_SEE_THIS_STORY_ILLUSTRATION_TEXT = m, l.getIntentDialogIllustration = p
}), 226)