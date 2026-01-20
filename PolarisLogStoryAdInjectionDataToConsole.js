__d("PolarisLogStoryAdInjectionDataToConsole", ["ExecutionEnvironment", "areEqual", "polarisDeveloperSettings", "throttle"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = [];

    function c(t) {
        if (!(e || (e = r("ExecutionEnvironment"))).canUseDOM) return function() {};
        var n = null;
        return t.subscribe(r("throttle")(function() {
            var e, a, i, l = t.getState();
            if (o("polarisDeveloperSettings").getCanLogStoryAdInjection() && l.ads.storyAdInjectionData != null) {
                var c = l.ads.storyAdInjectionData,
                    d = c.availableStoryAdIds,
                    m = c.earliestRequestPosition,
                    p = c.injectedStoryAdIds,
                    _ = c.seenStoryAdIds,
                    f = l.stories.currentTrayOrder.indexOf(l.stories.currentReelId);
                (s || (s = r("areEqual")))(n, l.ads.storyAdInjectionData) || (console.group("STORY_AD_INJECTION_STATE"), ((e = n) == null ? void 0 : e.availableStoryAdIds) !== d && d.length > 0, ((a = n) == null ? void 0 : a.injectedStoryAdIds) !== p && p.length > 0, ((i = n) == null ? void 0 : i.seenStoryAdIds) !== _ && _.length > 0, console.groupEnd(), n = l.ads.storyAdInjectionData, u.push({
                    availableStoryAdIds: d.join(", "),
                    injectedStoryAdIds: p.join(", "),
                    seenStoryAdIds: _.join(", ")
                }))
            }
        }, 200))
    }

    function d(e) {
        var t = e.action,
            n = ["automatic_forward", "click_preview_forward_1", "click_preview_forward_2", "click_preview_back_1", "click_preview_back_2", "tap_exit"];
        o("polarisDeveloperSettings").getCanLogStoryAdInjection() && n.includes(t) && (console.group("STORY_AD_INJECTION_STATE"), console.groupEnd(), t === "tap_exit" && (console.group("STORY_AD_INJECTION_STATE"), console.table(u), console.groupEnd()))
    }
    l.observeStoreForLoggingStoryAdInjectionData = c, l.logStoryAdFalcoEventNameToConsole = d
}), 98)