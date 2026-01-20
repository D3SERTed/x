__d("IGDChatTabsStateReducer", ["FBImmer", "IGDChatTabsStateTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        activeView: void 0,
        config: {
            openedTabsLimit: 1
        },
        minimizedTabs: new Map,
        notifications: new Map,
        openedTabs: new Map,
        previousView: void 0,
        selectedThreadKeyFromInbox: void 0
    };

    function s(e, t) {
        switch (t.type) {
            case "open_tab": {
                e.previousView = e.activeView, e.activeView = o("IGDChatTabsStateTypes").IGDChatTabsView.ChatTabsThreadView, e.selectedThreadKeyFromInbox = void 0;
                var n = t.threadKey;
                if (e.openedTabs.has(n)) break;
                if (e.minimizedTabs.delete(n), e.openedTabs.set(n, {
                        chatTabEntrypointRef: t.chatTabEntrypointRef,
                        lastTabActivityTimestamp: Date.now(),
                        source: t.source,
                        threadKey: n
                    }), e.openedTabs.size > e.config.openedTabsLimit) {
                    var r = Array.from(e.openedTabs.values()),
                        a = r.reduce(function(e, t) {
                            return e.lastTabActivityTimestamp < t.lastTabActivityTimestamp ? e : t
                        });
                    e.openedTabs.delete(a.threadKey), e.minimizedTabs.set(a.threadKey, a)
                }
                break
            }
            case "close_tab":
                e.previousView = e.activeView, e.activeView = void 0, e.minimizedTabs.delete(t.threadKey), e.openedTabs.delete(t.threadKey), e.selectedThreadKeyFromInbox = void 0;
                break;
            case "minimize_tab": {
                var i, l = t.threadKey;
                if (e.minimizedTabs.has(l)) break;
                var s = e.openedTabs.get(l);
                e.openedTabs.delete(l), e.minimizedTabs.set(l, {
                    chatTabEntrypointRef: s == null ? void 0 : s.chatTabEntrypointRef,
                    lastTabActivityTimestamp: Date.now(),
                    source: (i = s == null ? void 0 : s.source) != null ? i : o("IGDChatTabsStateTypes").IGDChatTabsMessagingInitiationSource.Unknown,
                    threadKey: l
                });
                break
            }
            case "reset_state": {
                e.activeView = void 0, e.previousView = void 0, e.selectedThreadKeyFromInbox = void 0, e.minimizedTabs = new Map, e.openedTabs = new Map;
                break
            }
            case "update_chat_tabs_config":
                e.config = t.config;
                break;
            case "open_view":
                t.entryPoint === "inboxThreadList" ? e.previousView = void 0 : e.previousView = e.activeView, e.activeView = t.view, e.selectedThreadKeyFromInbox = void 0;
                break;
            case "close_view":
                e.previousView = e.activeView, e.activeView = void 0, e.selectedThreadKeyFromInbox = void 0;
                break;
            case "push_notification": {
                if (e.notifications.has(t.notification.messageId)) break;
                e.notifications = e.notifications.set(t.notification.messageId, t.notification);
                break
            }
            case "clear_notification": {
                e.notifications.delete(t.messageId);
                break
            }
            case "update_selected_thread_key_from_inbox": {
                e.selectedThreadKeyFromInbox = t.threadKey;
                break
            }
        }
        return e
    }
    var u = o("FBImmer").produce(s);
    l.DEFAULT_STATE = e, l.IGDChatTabsStateReducer = u
}), 98)