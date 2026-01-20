__d("LSTaskSerializerUnauthenticatedTask", ["LSArrayGetObjectAt", "LSBase64Encode.nop", "LSIsExperimentCapabilityEnabled.nop", "LSMailboxTaskCompletionApiOnTaskCompletion", "LSRemoveUsedTokens", "LSVoprfHmac.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(n) {
                return t.db.table(311).fetch([
                    [
                        [e[0]]
                    ]
                ]).next().then(function(e, t) {
                    var n = e.done,
                        o = e.value;
                    return n ? r[0] = void 0 : (t = o.item, r[0] = t.projectName)
                })
            }, function(o) {
                return r[0] !== void 0 ? t.sequence([function(o) {
                    return e[1] !== void 0 ? t.sequence([function(e) {
                        return r[9] = t.createArray(), r[10] = t.i64.of_float(Date.now()), t.forEach(t.filter(t.db.table(307).fetch(), function(e) {
                            return r[0] === e.projectName && t.i64.gt(e.expirationTimestampMs, r[10])
                        }), function(e) {
                            var t = e.item;
                            return r[16] = (r[9].push(t.configId), r[9])
                        })
                    }, function(e) {
                        return t.sequence([function(e) {
                            return r[16] = t.createArray(), r[17] = t.i64.of_int32(r[9].length), t.i64.gt(r[17], t.i64.cast([0, 0])) ? t.loopAsync(r[17], function(e) {
                                return r[19] = e, t.sequence([function(e) {
                                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[9], r[19]).then(function(e) {
                                        var t;
                                        return t = e, r[20] = t[0], r[21] = t[1], t
                                    })
                                }, function(e) {
                                    return r[22] = (r[16].push(r[20]), r[16])
                                }])
                            }) : t.resolve()
                        }, function(e) {
                            return r[18] = r[16].join(","), r[11] = r[18]
                        }])
                    }, function(o) {
                        return t.filter(t.db.table(309).fetch(), function(e) {
                            return r[9].includes(e.configId) && t.i64.gt(e.redeemLimit, t.i64.cast([0, 0]))
                        }).next().then(function(o, a) {
                            var i = o.done,
                                l = o.value;
                            return i ? t.sequence([function(e) {
                                return t.nativeOperation(n("LSIsExperimentCapabilityEnabled.nop"), t.i64.cast([0, 0]), r[0]).then(function(e) {
                                    var t;
                                    return t = e, r[16] = t[0], t
                                })
                            }, function(o) {
                                return r[16] ? t.sequence([function(n) {
                                    return t.db.table(311).fetch([
                                        [
                                            [e[0]]
                                        ]
                                    ]).next().then(function(e, n) {
                                        var o = e.done,
                                            a = e.value;
                                        return o ? r[20] = t.i64.cast([0, 0]) : (n = a.item, r[20] = n.failureCount)
                                    })
                                }, function(n) {
                                    return t.forEach(t.db.table(311).fetch([
                                        [
                                            [e[0]]
                                        ]
                                    ]), function(e) {
                                        var n = e.item;
                                        return t.forEach(t.db.table(311).fetch([
                                            [
                                                [n.taskId]
                                            ]
                                        ]), function(e) {
                                            var n = e.update,
                                                o = e.item;
                                            return n({
                                                failureCount: t.i64.add(r[20], t.i64.cast([0, 1]))
                                            })
                                        })
                                    })
                                }, function(e) {
                                    var n;
                                    return n = [void 0, void 0, t.i64.mul(t.i64.lsl_(t.i64.cast([0, 1]), t.i64.to_int32(t.i64.mod_(r[20], t.i64.cast([0, 7])))), t.i64.cast([0, 500]))], r[17] = n[0], r[18] = n[1], r[19] = n[2], n
                                }]) : t.sequence([function(r) {
                                    return t.storedProcedure(n("LSMailboxTaskCompletionApiOnTaskCompletion"), e[0], !1)
                                }, function(n) {
                                    var o;
                                    return r[20] = t.createArray(), r[21] = (r[20].push("Unauthenticated Task Serializer: no valid tokens"), r[20]), r[22] = (r[20].push(e[0]), r[20]), r[23] = (r[20].push(r[0]), r[20]), r[24] = t.toJSON(r[20]), (function(e) {
                                        t.logger(e).mustfix(e)
                                    })(r[24]), o = [void 0, void 0, void 0], r[17] = o[0], r[18] = o[1], r[19] = o[2]
                                }])
                            }, function(e) {
                                var t;
                                return t = [r[17], r[18], r[19]], r[12] = t[0], r[13] = t[1], r[14] = t[2], t
                            }]) : (a = l.item, t.sequence([function(o) {
                                return r[20] = a.tokenId, t.nativeOperation(n("LSVoprfHmac.nop"), e[2] == null ? "" : e[2], a.sharedSecret).then(function(e) {
                                    var t;
                                    return t = e, r[16] = t[0], t
                                })
                            }, function(o) {
                                return t.blobs.neq(r[16], void 0) ? t.sequence([function(e) {
                                    return t.forEach(t.db.table(309).fetch([
                                        [
                                            [r[20]]
                                        ]
                                    ]), function(e) {
                                        var n = e.update,
                                            r = e.item;
                                        return n({
                                            redeemLimit: t.i64.sub(r.redeemLimit, t.i64.cast([0, 1]))
                                        })
                                    })
                                }, function(e) {
                                    return t.nativeOperation(n("LSBase64Encode.nop"), r[16]).then(function(e) {
                                        var t;
                                        return t = e, r[21] = t[0], t
                                    })
                                }, function(e) {
                                    return t.nativeOperation(n("LSBase64Encode.nop"), a.nonce).then(function(e) {
                                        var t;
                                        return t = e, r[22] = t[0], t
                                    })
                                }, function(n) {
                                    var o;
                                    return r[23] = new t.Map, r[23].set("config_id", a.configId), r[23].set("tag", r[21] == null ? "" : r[21]), r[23].set("aux", r[22] == null ? "" : r[22]), r[23].set("project_name", r[0]), r[24] = t.toJSON(r[23]), r[25] = new t.Map, r[25].set("payload", e[2] == null ? "" : e[2]), r[25].set("token", r[24]), r[26] = t.toJSON(r[25]), o = [r[26], t.i64.from_string(e[1]), void 0], r[17] = o[0], r[18] = o[1], r[19] = o[2]
                                }]) : t.sequence([function(e) {
                                    return t.forEach(t.db.table(309).fetch([
                                        [
                                            [r[20]]
                                        ]
                                    ]), function(e) {
                                        return e.delete()
                                    })
                                }, function(r) {
                                    return t.storedProcedure(n("LSMailboxTaskCompletionApiOnTaskCompletion"), e[0], !1)
                                }, function(n) {
                                    var o;
                                    return r[21] = t.createArray(), r[22] = (r[21].push("Unauthenticated Task Serializer: hmac failed"), r[21]), r[23] = (r[21].push(e[0]), r[21]), r[24] = t.toJSON(r[21]), (function(e) {
                                        t.logger(e).mustfix(e)
                                    })(r[24]), o = [void 0, void 0, void 0], r[17] = o[0], r[18] = o[1], r[19] = o[2]
                                }])
                            }, function(e) {
                                var t;
                                return t = [r[17], r[18], r[19]], r[12] = t[0], r[13] = t[1], r[14] = t[2], t
                            }]))
                        })
                    }, function(e) {
                        var t;
                        return t = [r[12], r[13], r[14]], r[6] = t[0], r[7] = t[1], r[8] = t[2], t
                    }]) : t.sequence([function(r) {
                        return t.storedProcedure(n("LSMailboxTaskCompletionApiOnTaskCompletion"), e[0], !1)
                    }, function(n) {
                        var o;
                        return r[9] = t.createArray(), r[10] = (r[9].push("Unauthenticated Task Serializer: task has no write label"), r[9]), r[11] = (r[9].push(e[0]), r[9]), r[12] = t.toJSON(r[9]), (function(e) {
                            t.logger(e).mustfix(e)
                        })(r[12]), o = [void 0, void 0, void 0], r[6] = o[0], r[7] = o[1], r[8] = o[2]
                    }])
                }, function(e) {
                    var t;
                    return t = [r[6], r[7], r[8]], r[2] = t[0], r[3] = t[1], r[4] = t[2], t
                }]) : t.sequence([function(r) {
                    return t.storedProcedure(n("LSMailboxTaskCompletionApiOnTaskCompletion"), e[0], !1)
                }, function(n) {
                    var o;
                    return r[6] = t.createArray(), r[7] = (r[6].push("Unauthenticated Task Serializer: anonymous_task_context row not found"), r[6]), r[8] = (r[6].push(e[0]), r[6]), r[9] = t.toJSON(r[6]), (function(e) {
                        t.logger(e).mustfix(e)
                    })(r[9]), o = [void 0, void 0, void 0], r[2] = o[0], r[3] = o[1], r[4] = o[2]
                }])
            }, function(e) {
                return t.storedProcedure(n("LSRemoveUsedTokens"))
            }, function(e) {
                return r[0] !== void 0 ? t.sequence([function(e) {
                    return t.nativeOperation(n("LSIsExperimentCapabilityEnabled.nop"), t.i64.cast([0, 1]), r[0]).then(function(e) {
                        var t;
                        return t = e, r[6] = t[0], t
                    })
                }, function(e) {
                    return r[6] ? t.sequence([function(e) {
                        return t.i64.neq(r[4], void 0) ? t.resolve(r[8] = !0) : t.sequence([function(e) {
                            return r[10] = t.createArray(), r[11] = t.i64.of_float(Date.now()), t.forEach(t.filter(t.db.table(307).fetch(), function(e) {
                                return r[0] === e.projectName && t.i64.gt(e.expirationTimestampMs, r[11])
                            }), function(e) {
                                var t = e.item;
                                return r[15] = (r[10].push(t.configId), r[10])
                            })
                        }, function(e) {
                            return t.sequence([function(e) {
                                return r[15] = t.createArray(), r[16] = t.i64.of_int32(r[10].length), t.i64.gt(r[16], t.i64.cast([0, 0])) ? t.loopAsync(r[16], function(e) {
                                    return r[18] = e, t.sequence([function(e) {
                                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[10], r[18]).then(function(e) {
                                            var t;
                                            return t = e, r[19] = t[0], r[20] = t[1], t
                                        })
                                    }, function(e) {
                                        return r[21] = (r[15].push(r[19]), r[15])
                                    }])
                                }) : t.resolve()
                            }, function(e) {
                                return r[17] = r[15].join(","), r[12] = r[17]
                            }])
                        }, function(e) {
                            return t.filter(t.db.table(309).fetch(), function(e) {
                                return r[10].includes(e.configId) && t.i64.gt(e.redeemLimit, t.i64.cast([0, 0]))
                            }).next().then(function(e, t) {
                                var n = e.done,
                                    o = e.value;
                                return n ? r[13] = !0 : (t = o.item, r[13] = !1)
                            })
                        }, function(e) {
                            return r[8] = r[13]
                        }])
                    }, function(e) {
                        return r[8] ? t.sequence([function(e) {
                            return t.filter(t.db.table(310).fetch(), function(e) {
                                return e.projectName === r[0]
                            }).next().then(function(e, t) {
                                var n = e.done,
                                    o = e.value;
                                return n ? r[10] = void 0 : (t = o.item, r[10] = t.taskId)
                            })
                        }, function(e) {
                            return r[9] = r[10]
                        }]) : t.resolve(r[9] = void 0)
                    }, function(e) {
                        return r[7] = r[9]
                    }]) : t.resolve(r[7] = void 0)
                }, function(e) {
                    return r[5] = r[7]
                }]) : t.resolve(r[5] = void 0)
            }, function(e) {
                var t;
                return t = [r[2], r[3], r[4], r[5]], o[0] = t[0], o[1] = t[1], o[2] = t[2], o[3] = t[3], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSAnonymousCredentialsTaskSerializerUnauthenticatedTaskStoredProcedure", e.__tables__ = ["anonymous_task_context", "secure_acs_configurations", "secure_acs_tokens", "acs_request_context"], a.exports = e
}), null)