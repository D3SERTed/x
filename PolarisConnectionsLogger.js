__d("PolarisConnectionsLogger", ["PolarisDeviceOrMachineId", "PolarisLocales", "PolarisLogger", "PolarisPigeonLogger", "PolarisUA", "keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("keyMirror")({
            activity_page: null,
            desktop: null,
            desktop_nux: null,
            discover_people: null,
            error: null,
            explore: null,
            favorites_management: null,
            feed_contextual_chain: null,
            feed_timeline: null,
            find_friends_contacts: null,
            follow_requests: null,
            followers: null,
            following: null,
            frx_web_reporting: null,
            hidden_post_unit: null,
            newsfeed_you: null,
            post: null,
            profile: null,
            profile_social_context: null,
            self_followers: null,
            self_following: null,
            story: null,
            top_accounts: null,
            trending_accounts_private_profile: null
        }),
        s = r("keyMirror")({
            activity_page: null,
            desktop_explore: null,
            desktop_feed: null,
            discover_people: null,
            empty_feed: null,
            end_of_feed: null,
            follower_list: null,
            hscroll_feed: null,
            logged_out_reels_unit: null,
            post_related_profile: null,
            profile: null,
            story_viewer_list: null,
            trending_accounts_private_profile: null,
            web_feed_hscroll_aysf: null,
            web_profile_chaining: null,
            web_related_profiles: null
        });

    function u(e) {
        var t = e.clickPoint,
            n = e.containerModule,
            a = e.eventName,
            i = e.followImpressionId,
            l = e.followStatus,
            s = e.position,
            u = e.targetId,
            c = e.viewModule,
            d = {
                click_point: t,
                device_model: o("PolarisUA").getBrowserString(),
                device_os: "Web",
                deviceid: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                follow_impression_id: i,
                follow_status: l,
                position: s,
                primary_locale: r("PolarisLocales").locale,
                target_id: u,
                view: c
            };
        o("PolarisLogger").logPigeonEvent(o("PolarisPigeonLogger").createEvent(a, o("PolarisLogger").getExtra(d), {
            module: n
        }))
    }
    l.CONNECTIONS_CONTAINER_MODULES = e, l.VIEW_MODULES = s, l.logConnectionAction = u
}), 98)