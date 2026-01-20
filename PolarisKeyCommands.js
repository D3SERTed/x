__d("PolarisKeyCommands", ["fbt", "CometKeys", "PolarisGenericStrings", "PolarisMediaViewerStrings", "gkx", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e, t = {
                key: (e = r("CometKeys")).QUESTION,
                shift: !0
            },
            n = {
                global: {
                    label: s._( /*BTDS*/ "Global"),
                    shortcuts: {
                        toggleBugReport: {
                            command: {
                                key: e.B
                            },
                            description: s._( /*BTDS*/ "Show bug report"),
                            order: 92
                        },
                        toggleNotificationPanel: {
                            command: {
                                key: e.N
                            },
                            description: s._( /*BTDS*/ "Open notifications"),
                            order: 91
                        },
                        toggleNub: {
                            command: t,
                            description: s._( /*BTDS*/ "Show shortcuts"),
                            isHiddenCommand: !0
                        },
                        toggleNubFunctionKey: {
                            command: {
                                key: e.F1
                            },
                            description: s._( /*BTDS*/ "Show shortcuts"),
                            order: 93
                        },
                        toggleSearchPanel: {
                            command: {
                                key: e.SLASH
                            },
                            description: s._( /*BTDS*/ "Open search"),
                            order: 90
                        }
                    }
                },
                keyboardShortcutsModal: {
                    label: s._( /*BTDS*/ "Keyboard shortcuts"),
                    shortcuts: {}
                },
                mediaViewer: {
                    label: s._( /*BTDS*/ "Media Viewer"),
                    shortcuts: {
                        exit: {
                            command: {
                                key: e.ESCAPE
                            },
                            description: s._( /*BTDS*/ "Exit media viewer"),
                            order: 3
                        },
                        goToNextIndex: {
                            command: {
                                key: e.RIGHT
                            },
                            description: o("PolarisGenericStrings").NEXT,
                            order: 4
                        },
                        goToPrevIndex: {
                            command: {
                                key: e.LEFT
                            },
                            description: o("PolarisGenericStrings").GO_BACK,
                            order: 5
                        },
                        navigateToNext: {
                            command: {
                                key: e.DOWN
                            },
                            description: o("PolarisMediaViewerStrings").MEDIA_VIEWER_DOWN_ALT_TEXT,
                            order: 2
                        },
                        navigateToPrev: {
                            command: {
                                key: e.UP
                            },
                            description: o("PolarisMediaViewerStrings").MEDIA_VIEWER_UP_ALT_TEXT,
                            order: 1
                        }
                    }
                },
                postModal: {
                    label: s._( /*BTDS*/ "Post Modal"),
                    shortcuts: {
                        exit: {
                            command: {
                                key: e.ESCAPE
                            },
                            description: s._( /*BTDS*/ "Exit post modal"),
                            order: 3
                        },
                        navigateLeft: {
                            command: {
                                key: e.LEFT
                            },
                            description: s._( /*BTDS*/ "Navigate left"),
                            order: 2
                        },
                        navigateRight: {
                            command: {
                                key: e.RIGHT
                            },
                            description: s._( /*BTDS*/ "Navigate right"),
                            order: 1
                        }
                    }
                },
                reels: {
                    label: s._( /*BTDS*/ "Stories"),
                    shortcuts: {
                        exit: {
                            command: {
                                key: e.ESCAPE
                            },
                            description: s._( /*BTDS*/ "Exit reels"),
                            order: 1
                        },
                        leftFocus: {
                            command: {
                                key: e.LEFT
                            },
                            description: s._( /*BTDS*/ "Move highlight left"),
                            order: 4
                        },
                        nextReel: {
                            command: {
                                key: e.DOWN
                            },
                            description: s._( /*BTDS*/ "Next reel"),
                            order: 2
                        },
                        prevReel: {
                            command: {
                                key: e.UP
                            },
                            description: s._( /*BTDS*/ "Previous reel"),
                            order: 5
                        },
                        rightFocus: {
                            command: {
                                key: e.RIGHT
                            },
                            description: s._( /*BTDS*/ "Move highlight right"),
                            order: 4
                        }
                    }
                },
                stories: {
                    label: s._( /*BTDS*/ "Stories"),
                    shortcuts: {
                        exit: {
                            command: {
                                key: e.ESCAPE
                            },
                            description: s._( /*BTDS*/ "Exit stories"),
                            order: 9
                        },
                        nextReel: {
                            command: {
                                key: e.DOWN
                            },
                            description: s._( /*BTDS*/ "Next user story"),
                            order: 2
                        },
                        nextStory: {
                            command: {
                                key: e.RIGHT
                            },
                            description: s._( /*BTDS*/ "Next story"),
                            order: 1
                        },
                        prevReel: {
                            command: {
                                key: e.UP
                            },
                            description: s._( /*BTDS*/ "Previous user story"),
                            order: 5
                        },
                        prevStory: {
                            command: {
                                key: e.LEFT
                            },
                            description: s._( /*BTDS*/ "Previous story"),
                            order: 4
                        },
                        togglePause: {
                            command: {
                                key: e.SPACE
                            },
                            description: s._( /*BTDS*/ "Play\/pause story"),
                            order: 3
                        },
                        toggleSound: {
                            command: {
                                key: e.M
                            },
                            description: s._( /*BTDS*/ "Unmute\/mute stories"),
                            order: 3
                        }
                    }
                }
            };
        return r("gkx")("25403") && (n.global.shortcuts.toggleDevTools = {
            command: {
                alt: !0,
                key: r("CometKeys").D
            },
            description: s._( /*BTDS*/ "[meta-only] Show\/hide dev tools"),
            isHiddenCommand: !0
        }), n
    }
    var d = Object.freeze(c()),
        m = d;
    l.default = m
}), 226)