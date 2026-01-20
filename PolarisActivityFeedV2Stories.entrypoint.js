__d("PolarisActivityFeedV2Stories.entrypoint", ["JSResourceForInteraction", "PolarisActivityFeedStoriesViewQuery$Parameters", "PolarisSuggestedUserListQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            return {
                queries: {
                    PolarisActivityFeedStoriesViewQuery: {
                        options: {
                            fetchPolicy: "store-and-network"
                        },
                        parameters: r("PolarisActivityFeedStoriesViewQuery$Parameters"),
                        variables: {
                            inbox_request_data: {},
                            pending_request_data: {}
                        }
                    },
                    PolarisSuggestedUserListQuery: {
                        options: {},
                        parameters: r("PolarisSuggestedUserListQuery$Parameters"),
                        variables: {
                            data: {
                                max_number_to_display: 30,
                                module: "discover_people"
                            }
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("PolarisActivityFeedV2Stories.react").__setRef("PolarisActivityFeedV2Stories.entrypoint")
    };
    l.default = e
}), 98)