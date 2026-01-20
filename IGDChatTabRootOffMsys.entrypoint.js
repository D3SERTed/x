__d("IGDChatTabRootOffMsys.entrypoint", ["IGDChatTabRootOffMsysQuery$Parameters", "IGDUqppSequenceIDTrackerSingleton", "JSResourceForInteraction", "useFeatureLimitsOffMsysQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e = r("IGDUqppSequenceIDTrackerSingleton").getSequenceID(),
                n = e != null ? String(e) : "",
                o = {
                    featureLimitsQueryRef: {
                        parameters: r("useFeatureLimitsOffMsysQuery$Parameters"),
                        variables: {}
                    },
                    slideThreadQueryRef: {
                        parameters: r("IGDChatTabRootOffMsysQuery$Parameters"),
                        variables: {
                            min_uq_seq_id: n,
                            thread_fbid: t.threadKey
                        }
                    }
                };
            return {
                queries: o
            }
        },
        root: r("JSResourceForInteraction")("IGDChatTabRootOffMsys.react").__setRef("IGDChatTabRootOffMsys.entrypoint")
    };
    l.default = e
}), 98)