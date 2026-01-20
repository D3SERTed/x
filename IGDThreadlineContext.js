__d("IGDThreadlineContext", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.createContext,
        c = u({
            currentReel: {
                id: null,
                type: "reshared"
            },
            setCurrentReel: function() {}
        }),
        d = u({
            reelTimestamp: null,
            setReelTimestamp: function() {}
        }),
        m = u({
            setShouldShowThreadline: function() {},
            shouldShowThreadline: !1
        }),
        p = u({
            isThreadlineComposerFocused: !1,
            setIsThreadlineComposerFocused: function() {}
        }),
        _ = u({
            addSentReelId: function() {},
            clearSentReelIds: function() {},
            isReelSent: function() {
                return !1
            }
        });
    l.ThreadlineCurrentReelContext = c, l.ThreadlineReelTimestampContext = d, l.ThreadlineShouldShowContext = m, l.ThreadlineIsComposerFocusedContext = p, l.ThreadlineSentReelsContext = _
}), 98)