__d("PolarisQPConstants", ["keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = (c = r("keyMirror"))({
            activity: null,
            app_start: null,
            edit_profile: null,
            explore: null,
            feed: null,
            inbox: null,
            inbox_folder_menu: null,
            landing: null,
            other_profile: null,
            own_profile: null,
            post: null,
            privacy_and_security: null,
            settings: null
        }),
        m = {
            INTERSTITIAL: "5780",
            LOGIN_INTERSTITIAL: "11497",
            PAGE_TOP: "5095",
            TOOLTIP: "5906"
        },
        p = c({
            actor_gateway_interstitial: null,
            consent_experience_kit_interstitial: null,
            consent_experiences_kit_ig: null,
            feta_account_auto_migration_dialog: null,
            feta_save_password_interstitial: null,
            ig_nido_enrollment: null,
            ig_nido_graduation: null,
            iig_celeb_bait_dialog: null,
            iig_celebration_fullscreen: null,
            iig_dialog: null,
            iig_fullscreen: null,
            iig_fullscreen_bullet_list: null,
            iig_fullscreen_rectangular_image: null,
            instagram_direct_launcher: null,
            instagram_footer_banner: null,
            instagram_tool_tip: null,
            standard_megaphone: null,
            standard_megaphone_ig: null
        }),
        _ = c({
            instagram_activity_feed_header: null,
            instagram_activity_feed_prompt: null,
            instagram_direct_web_broadcast_channel: null,
            instagram_direct_web_e2ee_chat: null,
            instagram_direct_web_professional_inbox: null,
            instagram_explore_prompt: null,
            instagram_feed_header: null,
            instagram_feed_prompt: null,
            instagram_landing_page: null,
            instagram_navigation_tooltip: null,
            instagram_other_profile_page_header: null,
            instagram_post_page_header: null,
            instagram_profile_page: null,
            instagram_settings_loaded: null,
            instagram_settings_page_prompt: null,
            session_start: null
        }),
        f = (e = {}, e[d.activity] = [m.PAGE_TOP, m.INTERSTITIAL, m.TOOLTIP], e[d.explore] = [m.PAGE_TOP, m.INTERSTITIAL, m.TOOLTIP], e[d.feed] = [m.PAGE_TOP, m.INTERSTITIAL, m.TOOLTIP], e[d.own_profile] = [m.PAGE_TOP, m.INTERSTITIAL, m.TOOLTIP], e[d.other_profile] = [m.PAGE_TOP, m.INTERSTITIAL, m.TOOLTIP], e[d.landing] = [m.PAGE_TOP, m.INTERSTITIAL, m.TOOLTIP], e[d.post] = [m.PAGE_TOP, m.TOOLTIP], e[d.settings] = [m.INTERSTITIAL, m.TOOLTIP], e[d.inbox] = [m.PAGE_TOP, m.INTERSTITIAL, m.TOOLTIP], e[d.inbox_folder_menu] = [m.TOOLTIP], e[d.app_start] = [m.LOGIN_INTERSTITIAL], e),
        g = (s = {}, s[d.activity] = [_.instagram_activity_feed_header, _.instagram_activity_feed_prompt, _.instagram_navigation_tooltip], s[d.explore] = [_.instagram_explore_prompt, _.instagram_navigation_tooltip], s[d.feed] = [_.instagram_feed_header, _.instagram_feed_prompt, _.instagram_navigation_tooltip], s[d.own_profile] = [_.instagram_profile_page, _.instagram_navigation_tooltip], s[d.other_profile] = [_.instagram_other_profile_page_header, _.instagram_navigation_tooltip], s[d.landing] = [_.instagram_landing_page], s[d.post] = [_.instagram_post_page_header, _.instagram_navigation_tooltip], s[d.settings] = [_.instagram_settings_page_prompt, _.instagram_settings_loaded], s[d.inbox] = [_.instagram_direct_web_e2ee_chat, _.instagram_direct_web_professional_inbox], s[d.inbox_folder_menu] = [_.instagram_direct_web_broadcast_channel], s[d.app_start] = [_.session_start], s),
        h = (u = {}, u[p.standard_megaphone] = 72, u[p.iig_celeb_bait_dialog] = 80, u[p.iig_celebration_fullscreen] = 80, u[p.iig_dialog] = 80, u[p.iig_fullscreen] = 80, u[p.iig_fullscreen_rectangular_image] = 80, u[p.instagram_footer_banner] = 72, u),
        y = c({
            click: null,
            view: null
        }),
        C = c({
            dismiss: null,
            primary: null,
            secondary: null
        }),
        b = c({
            max_width: null,
            tooltip_anchor: null,
            tooltip_arrow_position: null,
            tooltip_direction: null,
            tooltip_duration: null
        }),
        v = c({
            direct_icon: null,
            ig_direct_channel_menu_tab: null,
            profile_icon: null
        }),
        S = c({
            DOWN: null,
            UP: null
        });
    l.SLOTS = d, l.SURFACES = m, l.TEMPLATES = p, l.TRIGGERS = _, l.SLOT_TO_SURFACES = f, l.SLOT_TO_TRIGGERS = g, l.IMAGE_SIZES = h, l.LOG_EVENTS = y, l.OBJECT_IDS = C, l.QP_TOOLTIP_PARAMETERS = b, l.QP_TOOLTIP_ANCHORS = v, l.QP_TOOLTIP_DIRECTIONS = S
}), 98)