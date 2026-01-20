__d("PluginTags", ["PluginAttrTypes"], function(e, t, n, r, o, a, i) {
    var l = {
            ad_library_spend_tracker: {
                country: r("PluginAttrTypes").string,
                time_preset: r("PluginAttrTypes").string,
                custom_start_date: r("PluginAttrTypes").string,
                custom_end_date: r("PluginAttrTypes").string,
                race_type: r("PluginAttrTypes").string,
                state: r("PluginAttrTypes").string,
                district: r("PluginAttrTypes").string,
                page_ids: r("PluginAttrTypes").string,
                include_vps: r("PluginAttrTypes").bool
            },
            comment_embed: {
                href: r("PluginAttrTypes").url,
                include_parent: r("PluginAttrTypes").bool
            },
            composer: {
                action_type: r("PluginAttrTypes").string,
                action_properties: r("PluginAttrTypes").string
            },
            create_event_button: {},
            group: {
                href: r("PluginAttrTypes").url,
                show_social_context: r("PluginAttrTypes").bool,
                show_group_info: r("PluginAttrTypes").bool,
                show_metadata: r("PluginAttrTypes").bool
            },
            like: {
                href: r("PluginAttrTypes").url,
                layout: r("PluginAttrTypes").string,
                show_faces: r("PluginAttrTypes").bool,
                share: r("PluginAttrTypes").bool,
                action: r("PluginAttrTypes").string,
                send: r("PluginAttrTypes").bool,
                size: r("PluginAttrTypes").string
            },
            like_box: {
                href: r("PluginAttrTypes").string,
                show_faces: r("PluginAttrTypes").bool,
                header: r("PluginAttrTypes").bool,
                stream: r("PluginAttrTypes").bool,
                force_wall: r("PluginAttrTypes").bool,
                show_border: r("PluginAttrTypes").bool,
                id: r("PluginAttrTypes").string,
                connections: r("PluginAttrTypes").string,
                profile_id: r("PluginAttrTypes").string,
                name: r("PluginAttrTypes").string
            },
            page: {
                href: r("PluginAttrTypes").string,
                hide_cta: r("PluginAttrTypes").bool,
                hide_cover: r("PluginAttrTypes").bool,
                small_header: r("PluginAttrTypes").bool,
                adapt_container_width: r("PluginAttrTypes").bool,
                show_facepile: r("PluginAttrTypes").bool,
                show_posts: r("PluginAttrTypes").bool,
                tabs: r("PluginAttrTypes").string
            },
            page_events: {
                href: r("PluginAttrTypes").url
            },
            post: {
                href: r("PluginAttrTypes").url,
                show_text: r("PluginAttrTypes").bool
            },
            profile_pic: {
                uid: r("PluginAttrTypes").string,
                linked: r("PluginAttrTypes").bool,
                href: r("PluginAttrTypes").string,
                size: r("PluginAttrTypes").string,
                facebook_logo: r("PluginAttrTypes").bool
            },
            send_to_mobile: {
                max_rows: r("PluginAttrTypes").string,
                show_faces: r("PluginAttrTypes").bool,
                size: r("PluginAttrTypes").string
            }
        },
        s = {
            fan: "like_box",
            likebox: "like_box"
        };
    Object.keys(s).forEach(function(e) {
        l[e] = l[s[e]]
    }), e = l, i.default = e
}, 98)