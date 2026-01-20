__d("IGDChatTabsStateTypes", ["$InternalEnum"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = n("$InternalEnum")({
            ChatTabsThreadListView: "chat_tabs_thread_list_view",
            ChatTabsThreadView: "chat_tabs_thread_view",
            ChatTabsOmnipickerView: "chat_tabs_omnipicker_view"
        }),
        l = n("$InternalEnum")({
            NotificationWithJewel: "notification_with_jewel",
            NotificationWithTabOpen: "notification_with_tab_open",
            ChatTabsThreadListItem: "chat_tabs_thread_list_item",
            ChatTabsOmnipicker: "chat_tabs_omnipicker",
            ChatTabsPOG: "chat_tabs_pog",
            Profile: "profile",
            UserHoverCard: "user_hover_card",
            DirectInbox: "direct_inbox",
            Unknown: "unknown",
            ShareSheet: "share_sheet",
            BusinessChats: "business_chats"
        });
    i.IGDChatTabsView = e, i.IGDChatTabsMessagingInitiationSource = l
}), 66)