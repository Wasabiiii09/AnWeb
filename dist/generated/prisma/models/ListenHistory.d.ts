import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ListenHistory
 *
 */
export type ListenHistoryModel = runtime.Types.Result.DefaultSelection<Prisma.$ListenHistoryPayload>;
export type AggregateListenHistory = {
    _count: ListenHistoryCountAggregateOutputType | null;
    _avg: ListenHistoryAvgAggregateOutputType | null;
    _sum: ListenHistorySumAggregateOutputType | null;
    _min: ListenHistoryMinAggregateOutputType | null;
    _max: ListenHistoryMaxAggregateOutputType | null;
};
export type ListenHistoryAvgAggregateOutputType = {
    id: number | null;
    userId: number | null;
    songId: number | null;
};
export type ListenHistorySumAggregateOutputType = {
    id: number | null;
    userId: number | null;
    songId: number | null;
};
export type ListenHistoryMinAggregateOutputType = {
    id: number | null;
    userId: number | null;
    songId: number | null;
    listenedAt: Date | null;
};
export type ListenHistoryMaxAggregateOutputType = {
    id: number | null;
    userId: number | null;
    songId: number | null;
    listenedAt: Date | null;
};
export type ListenHistoryCountAggregateOutputType = {
    id: number;
    userId: number;
    songId: number;
    listenedAt: number;
    _all: number;
};
export type ListenHistoryAvgAggregateInputType = {
    id?: true;
    userId?: true;
    songId?: true;
};
export type ListenHistorySumAggregateInputType = {
    id?: true;
    userId?: true;
    songId?: true;
};
export type ListenHistoryMinAggregateInputType = {
    id?: true;
    userId?: true;
    songId?: true;
    listenedAt?: true;
};
export type ListenHistoryMaxAggregateInputType = {
    id?: true;
    userId?: true;
    songId?: true;
    listenedAt?: true;
};
export type ListenHistoryCountAggregateInputType = {
    id?: true;
    userId?: true;
    songId?: true;
    listenedAt?: true;
    _all?: true;
};
export type ListenHistoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ListenHistory to aggregate.
     */
    where?: Prisma.ListenHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ListenHistories to fetch.
     */
    orderBy?: Prisma.ListenHistoryOrderByWithRelationInput | Prisma.ListenHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ListenHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ListenHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ListenHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ListenHistories
    **/
    _count?: true | ListenHistoryCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ListenHistoryAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ListenHistorySumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ListenHistoryMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ListenHistoryMaxAggregateInputType;
};
export type GetListenHistoryAggregateType<T extends ListenHistoryAggregateArgs> = {
    [P in keyof T & keyof AggregateListenHistory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateListenHistory[P]> : Prisma.GetScalarType<T[P], AggregateListenHistory[P]>;
};
export type ListenHistoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ListenHistoryWhereInput;
    orderBy?: Prisma.ListenHistoryOrderByWithAggregationInput | Prisma.ListenHistoryOrderByWithAggregationInput[];
    by: Prisma.ListenHistoryScalarFieldEnum[] | Prisma.ListenHistoryScalarFieldEnum;
    having?: Prisma.ListenHistoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ListenHistoryCountAggregateInputType | true;
    _avg?: ListenHistoryAvgAggregateInputType;
    _sum?: ListenHistorySumAggregateInputType;
    _min?: ListenHistoryMinAggregateInputType;
    _max?: ListenHistoryMaxAggregateInputType;
};
export type ListenHistoryGroupByOutputType = {
    id: number;
    userId: number;
    songId: number;
    listenedAt: Date;
    _count: ListenHistoryCountAggregateOutputType | null;
    _avg: ListenHistoryAvgAggregateOutputType | null;
    _sum: ListenHistorySumAggregateOutputType | null;
    _min: ListenHistoryMinAggregateOutputType | null;
    _max: ListenHistoryMaxAggregateOutputType | null;
};
type GetListenHistoryGroupByPayload<T extends ListenHistoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ListenHistoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ListenHistoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ListenHistoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ListenHistoryGroupByOutputType[P]>;
}>>;
export type ListenHistoryWhereInput = {
    AND?: Prisma.ListenHistoryWhereInput | Prisma.ListenHistoryWhereInput[];
    OR?: Prisma.ListenHistoryWhereInput[];
    NOT?: Prisma.ListenHistoryWhereInput | Prisma.ListenHistoryWhereInput[];
    id?: Prisma.IntFilter<"ListenHistory"> | number;
    userId?: Prisma.IntFilter<"ListenHistory"> | number;
    songId?: Prisma.IntFilter<"ListenHistory"> | number;
    listenedAt?: Prisma.DateTimeFilter<"ListenHistory"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    song?: Prisma.XOR<Prisma.SongScalarRelationFilter, Prisma.SongWhereInput>;
};
export type ListenHistoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    songId?: Prisma.SortOrder;
    listenedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    song?: Prisma.SongOrderByWithRelationInput;
};
export type ListenHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.ListenHistoryWhereInput | Prisma.ListenHistoryWhereInput[];
    OR?: Prisma.ListenHistoryWhereInput[];
    NOT?: Prisma.ListenHistoryWhereInput | Prisma.ListenHistoryWhereInput[];
    userId?: Prisma.IntFilter<"ListenHistory"> | number;
    songId?: Prisma.IntFilter<"ListenHistory"> | number;
    listenedAt?: Prisma.DateTimeFilter<"ListenHistory"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    song?: Prisma.XOR<Prisma.SongScalarRelationFilter, Prisma.SongWhereInput>;
}, "id">;
export type ListenHistoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    songId?: Prisma.SortOrder;
    listenedAt?: Prisma.SortOrder;
    _count?: Prisma.ListenHistoryCountOrderByAggregateInput;
    _avg?: Prisma.ListenHistoryAvgOrderByAggregateInput;
    _max?: Prisma.ListenHistoryMaxOrderByAggregateInput;
    _min?: Prisma.ListenHistoryMinOrderByAggregateInput;
    _sum?: Prisma.ListenHistorySumOrderByAggregateInput;
};
export type ListenHistoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.ListenHistoryScalarWhereWithAggregatesInput | Prisma.ListenHistoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.ListenHistoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ListenHistoryScalarWhereWithAggregatesInput | Prisma.ListenHistoryScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"ListenHistory"> | number;
    userId?: Prisma.IntWithAggregatesFilter<"ListenHistory"> | number;
    songId?: Prisma.IntWithAggregatesFilter<"ListenHistory"> | number;
    listenedAt?: Prisma.DateTimeWithAggregatesFilter<"ListenHistory"> | Date | string;
};
export type ListenHistoryCreateInput = {
    listenedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutHistoryInput;
    song: Prisma.SongCreateNestedOneWithoutHistoryInput;
};
export type ListenHistoryUncheckedCreateInput = {
    id?: number;
    userId: number;
    songId: number;
    listenedAt?: Date | string;
};
export type ListenHistoryUpdateInput = {
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutHistoryNestedInput;
    song?: Prisma.SongUpdateOneRequiredWithoutHistoryNestedInput;
};
export type ListenHistoryUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    songId?: Prisma.IntFieldUpdateOperationsInput | number;
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ListenHistoryCreateManyInput = {
    id?: number;
    userId: number;
    songId: number;
    listenedAt?: Date | string;
};
export type ListenHistoryUpdateManyMutationInput = {
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ListenHistoryUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    songId?: Prisma.IntFieldUpdateOperationsInput | number;
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ListenHistoryListRelationFilter = {
    every?: Prisma.ListenHistoryWhereInput;
    some?: Prisma.ListenHistoryWhereInput;
    none?: Prisma.ListenHistoryWhereInput;
};
export type ListenHistoryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ListenHistoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    songId?: Prisma.SortOrder;
    listenedAt?: Prisma.SortOrder;
};
export type ListenHistoryAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    songId?: Prisma.SortOrder;
};
export type ListenHistoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    songId?: Prisma.SortOrder;
    listenedAt?: Prisma.SortOrder;
};
export type ListenHistoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    songId?: Prisma.SortOrder;
    listenedAt?: Prisma.SortOrder;
};
export type ListenHistorySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    songId?: Prisma.SortOrder;
};
export type ListenHistoryCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutUserInput, Prisma.ListenHistoryUncheckedCreateWithoutUserInput> | Prisma.ListenHistoryCreateWithoutUserInput[] | Prisma.ListenHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutUserInput | Prisma.ListenHistoryCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ListenHistoryCreateManyUserInputEnvelope;
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
};
export type ListenHistoryUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutUserInput, Prisma.ListenHistoryUncheckedCreateWithoutUserInput> | Prisma.ListenHistoryCreateWithoutUserInput[] | Prisma.ListenHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutUserInput | Prisma.ListenHistoryCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ListenHistoryCreateManyUserInputEnvelope;
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
};
export type ListenHistoryUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutUserInput, Prisma.ListenHistoryUncheckedCreateWithoutUserInput> | Prisma.ListenHistoryCreateWithoutUserInput[] | Prisma.ListenHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutUserInput | Prisma.ListenHistoryCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ListenHistoryUpsertWithWhereUniqueWithoutUserInput | Prisma.ListenHistoryUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ListenHistoryCreateManyUserInputEnvelope;
    set?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    disconnect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    delete?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    update?: Prisma.ListenHistoryUpdateWithWhereUniqueWithoutUserInput | Prisma.ListenHistoryUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ListenHistoryUpdateManyWithWhereWithoutUserInput | Prisma.ListenHistoryUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ListenHistoryScalarWhereInput | Prisma.ListenHistoryScalarWhereInput[];
};
export type ListenHistoryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutUserInput, Prisma.ListenHistoryUncheckedCreateWithoutUserInput> | Prisma.ListenHistoryCreateWithoutUserInput[] | Prisma.ListenHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutUserInput | Prisma.ListenHistoryCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ListenHistoryUpsertWithWhereUniqueWithoutUserInput | Prisma.ListenHistoryUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ListenHistoryCreateManyUserInputEnvelope;
    set?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    disconnect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    delete?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    update?: Prisma.ListenHistoryUpdateWithWhereUniqueWithoutUserInput | Prisma.ListenHistoryUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ListenHistoryUpdateManyWithWhereWithoutUserInput | Prisma.ListenHistoryUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ListenHistoryScalarWhereInput | Prisma.ListenHistoryScalarWhereInput[];
};
export type ListenHistoryCreateNestedManyWithoutSongInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutSongInput, Prisma.ListenHistoryUncheckedCreateWithoutSongInput> | Prisma.ListenHistoryCreateWithoutSongInput[] | Prisma.ListenHistoryUncheckedCreateWithoutSongInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutSongInput | Prisma.ListenHistoryCreateOrConnectWithoutSongInput[];
    createMany?: Prisma.ListenHistoryCreateManySongInputEnvelope;
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
};
export type ListenHistoryUncheckedCreateNestedManyWithoutSongInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutSongInput, Prisma.ListenHistoryUncheckedCreateWithoutSongInput> | Prisma.ListenHistoryCreateWithoutSongInput[] | Prisma.ListenHistoryUncheckedCreateWithoutSongInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutSongInput | Prisma.ListenHistoryCreateOrConnectWithoutSongInput[];
    createMany?: Prisma.ListenHistoryCreateManySongInputEnvelope;
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
};
export type ListenHistoryUpdateManyWithoutSongNestedInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutSongInput, Prisma.ListenHistoryUncheckedCreateWithoutSongInput> | Prisma.ListenHistoryCreateWithoutSongInput[] | Prisma.ListenHistoryUncheckedCreateWithoutSongInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutSongInput | Prisma.ListenHistoryCreateOrConnectWithoutSongInput[];
    upsert?: Prisma.ListenHistoryUpsertWithWhereUniqueWithoutSongInput | Prisma.ListenHistoryUpsertWithWhereUniqueWithoutSongInput[];
    createMany?: Prisma.ListenHistoryCreateManySongInputEnvelope;
    set?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    disconnect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    delete?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    update?: Prisma.ListenHistoryUpdateWithWhereUniqueWithoutSongInput | Prisma.ListenHistoryUpdateWithWhereUniqueWithoutSongInput[];
    updateMany?: Prisma.ListenHistoryUpdateManyWithWhereWithoutSongInput | Prisma.ListenHistoryUpdateManyWithWhereWithoutSongInput[];
    deleteMany?: Prisma.ListenHistoryScalarWhereInput | Prisma.ListenHistoryScalarWhereInput[];
};
export type ListenHistoryUncheckedUpdateManyWithoutSongNestedInput = {
    create?: Prisma.XOR<Prisma.ListenHistoryCreateWithoutSongInput, Prisma.ListenHistoryUncheckedCreateWithoutSongInput> | Prisma.ListenHistoryCreateWithoutSongInput[] | Prisma.ListenHistoryUncheckedCreateWithoutSongInput[];
    connectOrCreate?: Prisma.ListenHistoryCreateOrConnectWithoutSongInput | Prisma.ListenHistoryCreateOrConnectWithoutSongInput[];
    upsert?: Prisma.ListenHistoryUpsertWithWhereUniqueWithoutSongInput | Prisma.ListenHistoryUpsertWithWhereUniqueWithoutSongInput[];
    createMany?: Prisma.ListenHistoryCreateManySongInputEnvelope;
    set?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    disconnect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    delete?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    connect?: Prisma.ListenHistoryWhereUniqueInput | Prisma.ListenHistoryWhereUniqueInput[];
    update?: Prisma.ListenHistoryUpdateWithWhereUniqueWithoutSongInput | Prisma.ListenHistoryUpdateWithWhereUniqueWithoutSongInput[];
    updateMany?: Prisma.ListenHistoryUpdateManyWithWhereWithoutSongInput | Prisma.ListenHistoryUpdateManyWithWhereWithoutSongInput[];
    deleteMany?: Prisma.ListenHistoryScalarWhereInput | Prisma.ListenHistoryScalarWhereInput[];
};
export type ListenHistoryCreateWithoutUserInput = {
    listenedAt?: Date | string;
    song: Prisma.SongCreateNestedOneWithoutHistoryInput;
};
export type ListenHistoryUncheckedCreateWithoutUserInput = {
    id?: number;
    songId: number;
    listenedAt?: Date | string;
};
export type ListenHistoryCreateOrConnectWithoutUserInput = {
    where: Prisma.ListenHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ListenHistoryCreateWithoutUserInput, Prisma.ListenHistoryUncheckedCreateWithoutUserInput>;
};
export type ListenHistoryCreateManyUserInputEnvelope = {
    data: Prisma.ListenHistoryCreateManyUserInput | Prisma.ListenHistoryCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ListenHistoryUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ListenHistoryWhereUniqueInput;
    update: Prisma.XOR<Prisma.ListenHistoryUpdateWithoutUserInput, Prisma.ListenHistoryUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ListenHistoryCreateWithoutUserInput, Prisma.ListenHistoryUncheckedCreateWithoutUserInput>;
};
export type ListenHistoryUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ListenHistoryWhereUniqueInput;
    data: Prisma.XOR<Prisma.ListenHistoryUpdateWithoutUserInput, Prisma.ListenHistoryUncheckedUpdateWithoutUserInput>;
};
export type ListenHistoryUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ListenHistoryScalarWhereInput;
    data: Prisma.XOR<Prisma.ListenHistoryUpdateManyMutationInput, Prisma.ListenHistoryUncheckedUpdateManyWithoutUserInput>;
};
export type ListenHistoryScalarWhereInput = {
    AND?: Prisma.ListenHistoryScalarWhereInput | Prisma.ListenHistoryScalarWhereInput[];
    OR?: Prisma.ListenHistoryScalarWhereInput[];
    NOT?: Prisma.ListenHistoryScalarWhereInput | Prisma.ListenHistoryScalarWhereInput[];
    id?: Prisma.IntFilter<"ListenHistory"> | number;
    userId?: Prisma.IntFilter<"ListenHistory"> | number;
    songId?: Prisma.IntFilter<"ListenHistory"> | number;
    listenedAt?: Prisma.DateTimeFilter<"ListenHistory"> | Date | string;
};
export type ListenHistoryCreateWithoutSongInput = {
    listenedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutHistoryInput;
};
export type ListenHistoryUncheckedCreateWithoutSongInput = {
    id?: number;
    userId: number;
    listenedAt?: Date | string;
};
export type ListenHistoryCreateOrConnectWithoutSongInput = {
    where: Prisma.ListenHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ListenHistoryCreateWithoutSongInput, Prisma.ListenHistoryUncheckedCreateWithoutSongInput>;
};
export type ListenHistoryCreateManySongInputEnvelope = {
    data: Prisma.ListenHistoryCreateManySongInput | Prisma.ListenHistoryCreateManySongInput[];
    skipDuplicates?: boolean;
};
export type ListenHistoryUpsertWithWhereUniqueWithoutSongInput = {
    where: Prisma.ListenHistoryWhereUniqueInput;
    update: Prisma.XOR<Prisma.ListenHistoryUpdateWithoutSongInput, Prisma.ListenHistoryUncheckedUpdateWithoutSongInput>;
    create: Prisma.XOR<Prisma.ListenHistoryCreateWithoutSongInput, Prisma.ListenHistoryUncheckedCreateWithoutSongInput>;
};
export type ListenHistoryUpdateWithWhereUniqueWithoutSongInput = {
    where: Prisma.ListenHistoryWhereUniqueInput;
    data: Prisma.XOR<Prisma.ListenHistoryUpdateWithoutSongInput, Prisma.ListenHistoryUncheckedUpdateWithoutSongInput>;
};
export type ListenHistoryUpdateManyWithWhereWithoutSongInput = {
    where: Prisma.ListenHistoryScalarWhereInput;
    data: Prisma.XOR<Prisma.ListenHistoryUpdateManyMutationInput, Prisma.ListenHistoryUncheckedUpdateManyWithoutSongInput>;
};
export type ListenHistoryCreateManyUserInput = {
    id?: number;
    songId: number;
    listenedAt?: Date | string;
};
export type ListenHistoryUpdateWithoutUserInput = {
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    song?: Prisma.SongUpdateOneRequiredWithoutHistoryNestedInput;
};
export type ListenHistoryUncheckedUpdateWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    songId?: Prisma.IntFieldUpdateOperationsInput | number;
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ListenHistoryUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    songId?: Prisma.IntFieldUpdateOperationsInput | number;
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ListenHistoryCreateManySongInput = {
    id?: number;
    userId: number;
    listenedAt?: Date | string;
};
export type ListenHistoryUpdateWithoutSongInput = {
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutHistoryNestedInput;
};
export type ListenHistoryUncheckedUpdateWithoutSongInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ListenHistoryUncheckedUpdateManyWithoutSongInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.IntFieldUpdateOperationsInput | number;
    listenedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ListenHistorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    songId?: boolean;
    listenedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    song?: boolean | Prisma.SongDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["listenHistory"]>;
export type ListenHistorySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    songId?: boolean;
    listenedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    song?: boolean | Prisma.SongDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["listenHistory"]>;
export type ListenHistorySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    songId?: boolean;
    listenedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    song?: boolean | Prisma.SongDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["listenHistory"]>;
export type ListenHistorySelectScalar = {
    id?: boolean;
    userId?: boolean;
    songId?: boolean;
    listenedAt?: boolean;
};
export type ListenHistoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "songId" | "listenedAt", ExtArgs["result"]["listenHistory"]>;
export type ListenHistoryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    song?: boolean | Prisma.SongDefaultArgs<ExtArgs>;
};
export type ListenHistoryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    song?: boolean | Prisma.SongDefaultArgs<ExtArgs>;
};
export type ListenHistoryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    song?: boolean | Prisma.SongDefaultArgs<ExtArgs>;
};
export type $ListenHistoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ListenHistory";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        song: Prisma.$SongPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        userId: number;
        songId: number;
        listenedAt: Date;
    }, ExtArgs["result"]["listenHistory"]>;
    composites: {};
};
export type ListenHistoryGetPayload<S extends boolean | null | undefined | ListenHistoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload, S>;
export type ListenHistoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ListenHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ListenHistoryCountAggregateInputType | true;
};
export interface ListenHistoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ListenHistory'];
        meta: {
            name: 'ListenHistory';
        };
    };
    /**
     * Find zero or one ListenHistory that matches the filter.
     * @param {ListenHistoryFindUniqueArgs} args - Arguments to find a ListenHistory
     * @example
     * // Get one ListenHistory
     * const listenHistory = await prisma.listenHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ListenHistoryFindUniqueArgs>(args: Prisma.SelectSubset<T, ListenHistoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ListenHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ListenHistoryFindUniqueOrThrowArgs} args - Arguments to find a ListenHistory
     * @example
     * // Get one ListenHistory
     * const listenHistory = await prisma.listenHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ListenHistoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ListenHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ListenHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListenHistoryFindFirstArgs} args - Arguments to find a ListenHistory
     * @example
     * // Get one ListenHistory
     * const listenHistory = await prisma.listenHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ListenHistoryFindFirstArgs>(args?: Prisma.SelectSubset<T, ListenHistoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ListenHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListenHistoryFindFirstOrThrowArgs} args - Arguments to find a ListenHistory
     * @example
     * // Get one ListenHistory
     * const listenHistory = await prisma.listenHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ListenHistoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ListenHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ListenHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListenHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ListenHistories
     * const listenHistories = await prisma.listenHistory.findMany()
     *
     * // Get first 10 ListenHistories
     * const listenHistories = await prisma.listenHistory.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const listenHistoryWithIdOnly = await prisma.listenHistory.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ListenHistoryFindManyArgs>(args?: Prisma.SelectSubset<T, ListenHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ListenHistory.
     * @param {ListenHistoryCreateArgs} args - Arguments to create a ListenHistory.
     * @example
     * // Create one ListenHistory
     * const ListenHistory = await prisma.listenHistory.create({
     *   data: {
     *     // ... data to create a ListenHistory
     *   }
     * })
     *
     */
    create<T extends ListenHistoryCreateArgs>(args: Prisma.SelectSubset<T, ListenHistoryCreateArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ListenHistories.
     * @param {ListenHistoryCreateManyArgs} args - Arguments to create many ListenHistories.
     * @example
     * // Create many ListenHistories
     * const listenHistory = await prisma.listenHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ListenHistoryCreateManyArgs>(args?: Prisma.SelectSubset<T, ListenHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ListenHistories and returns the data saved in the database.
     * @param {ListenHistoryCreateManyAndReturnArgs} args - Arguments to create many ListenHistories.
     * @example
     * // Create many ListenHistories
     * const listenHistory = await prisma.listenHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ListenHistories and only return the `id`
     * const listenHistoryWithIdOnly = await prisma.listenHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ListenHistoryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ListenHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ListenHistory.
     * @param {ListenHistoryDeleteArgs} args - Arguments to delete one ListenHistory.
     * @example
     * // Delete one ListenHistory
     * const ListenHistory = await prisma.listenHistory.delete({
     *   where: {
     *     // ... filter to delete one ListenHistory
     *   }
     * })
     *
     */
    delete<T extends ListenHistoryDeleteArgs>(args: Prisma.SelectSubset<T, ListenHistoryDeleteArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ListenHistory.
     * @param {ListenHistoryUpdateArgs} args - Arguments to update one ListenHistory.
     * @example
     * // Update one ListenHistory
     * const listenHistory = await prisma.listenHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ListenHistoryUpdateArgs>(args: Prisma.SelectSubset<T, ListenHistoryUpdateArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ListenHistories.
     * @param {ListenHistoryDeleteManyArgs} args - Arguments to filter ListenHistories to delete.
     * @example
     * // Delete a few ListenHistories
     * const { count } = await prisma.listenHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ListenHistoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, ListenHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ListenHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListenHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ListenHistories
     * const listenHistory = await prisma.listenHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ListenHistoryUpdateManyArgs>(args: Prisma.SelectSubset<T, ListenHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ListenHistories and returns the data updated in the database.
     * @param {ListenHistoryUpdateManyAndReturnArgs} args - Arguments to update many ListenHistories.
     * @example
     * // Update many ListenHistories
     * const listenHistory = await prisma.listenHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ListenHistories and only return the `id`
     * const listenHistoryWithIdOnly = await prisma.listenHistory.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends ListenHistoryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ListenHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ListenHistory.
     * @param {ListenHistoryUpsertArgs} args - Arguments to update or create a ListenHistory.
     * @example
     * // Update or create a ListenHistory
     * const listenHistory = await prisma.listenHistory.upsert({
     *   create: {
     *     // ... data to create a ListenHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ListenHistory we want to update
     *   }
     * })
     */
    upsert<T extends ListenHistoryUpsertArgs>(args: Prisma.SelectSubset<T, ListenHistoryUpsertArgs<ExtArgs>>): Prisma.Prisma__ListenHistoryClient<runtime.Types.Result.GetResult<Prisma.$ListenHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ListenHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListenHistoryCountArgs} args - Arguments to filter ListenHistories to count.
     * @example
     * // Count the number of ListenHistories
     * const count = await prisma.listenHistory.count({
     *   where: {
     *     // ... the filter for the ListenHistories we want to count
     *   }
     * })
    **/
    count<T extends ListenHistoryCountArgs>(args?: Prisma.Subset<T, ListenHistoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ListenHistoryCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ListenHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListenHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ListenHistoryAggregateArgs>(args: Prisma.Subset<T, ListenHistoryAggregateArgs>): Prisma.PrismaPromise<GetListenHistoryAggregateType<T>>;
    /**
     * Group by ListenHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListenHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends ListenHistoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ListenHistoryGroupByArgs['orderBy'];
    } : {
        orderBy?: ListenHistoryGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ListenHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetListenHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ListenHistory model
     */
    readonly fields: ListenHistoryFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ListenHistory.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ListenHistoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    song<T extends Prisma.SongDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SongDefaultArgs<ExtArgs>>): Prisma.Prisma__SongClient<runtime.Types.Result.GetResult<Prisma.$SongPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the ListenHistory model
 */
export interface ListenHistoryFieldRefs {
    readonly id: Prisma.FieldRef<"ListenHistory", 'Int'>;
    readonly userId: Prisma.FieldRef<"ListenHistory", 'Int'>;
    readonly songId: Prisma.FieldRef<"ListenHistory", 'Int'>;
    readonly listenedAt: Prisma.FieldRef<"ListenHistory", 'DateTime'>;
}
/**
 * ListenHistory findUnique
 */
export type ListenHistoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which ListenHistory to fetch.
     */
    where: Prisma.ListenHistoryWhereUniqueInput;
};
/**
 * ListenHistory findUniqueOrThrow
 */
export type ListenHistoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which ListenHistory to fetch.
     */
    where: Prisma.ListenHistoryWhereUniqueInput;
};
/**
 * ListenHistory findFirst
 */
export type ListenHistoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which ListenHistory to fetch.
     */
    where?: Prisma.ListenHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ListenHistories to fetch.
     */
    orderBy?: Prisma.ListenHistoryOrderByWithRelationInput | Prisma.ListenHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ListenHistories.
     */
    cursor?: Prisma.ListenHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ListenHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ListenHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ListenHistories.
     */
    distinct?: Prisma.ListenHistoryScalarFieldEnum | Prisma.ListenHistoryScalarFieldEnum[];
};
/**
 * ListenHistory findFirstOrThrow
 */
export type ListenHistoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which ListenHistory to fetch.
     */
    where?: Prisma.ListenHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ListenHistories to fetch.
     */
    orderBy?: Prisma.ListenHistoryOrderByWithRelationInput | Prisma.ListenHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ListenHistories.
     */
    cursor?: Prisma.ListenHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ListenHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ListenHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ListenHistories.
     */
    distinct?: Prisma.ListenHistoryScalarFieldEnum | Prisma.ListenHistoryScalarFieldEnum[];
};
/**
 * ListenHistory findMany
 */
export type ListenHistoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * Filter, which ListenHistories to fetch.
     */
    where?: Prisma.ListenHistoryWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ListenHistories to fetch.
     */
    orderBy?: Prisma.ListenHistoryOrderByWithRelationInput | Prisma.ListenHistoryOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ListenHistories.
     */
    cursor?: Prisma.ListenHistoryWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ListenHistories from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ListenHistories.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ListenHistories.
     */
    distinct?: Prisma.ListenHistoryScalarFieldEnum | Prisma.ListenHistoryScalarFieldEnum[];
};
/**
 * ListenHistory create
 */
export type ListenHistoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * The data needed to create a ListenHistory.
     */
    data: Prisma.XOR<Prisma.ListenHistoryCreateInput, Prisma.ListenHistoryUncheckedCreateInput>;
};
/**
 * ListenHistory createMany
 */
export type ListenHistoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ListenHistories.
     */
    data: Prisma.ListenHistoryCreateManyInput | Prisma.ListenHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ListenHistory createManyAndReturn
 */
export type ListenHistoryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * The data used to create many ListenHistories.
     */
    data: Prisma.ListenHistoryCreateManyInput | Prisma.ListenHistoryCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ListenHistory update
 */
export type ListenHistoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * The data needed to update a ListenHistory.
     */
    data: Prisma.XOR<Prisma.ListenHistoryUpdateInput, Prisma.ListenHistoryUncheckedUpdateInput>;
    /**
     * Choose, which ListenHistory to update.
     */
    where: Prisma.ListenHistoryWhereUniqueInput;
};
/**
 * ListenHistory updateMany
 */
export type ListenHistoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ListenHistories.
     */
    data: Prisma.XOR<Prisma.ListenHistoryUpdateManyMutationInput, Prisma.ListenHistoryUncheckedUpdateManyInput>;
    /**
     * Filter which ListenHistories to update
     */
    where?: Prisma.ListenHistoryWhereInput;
    /**
     * Limit how many ListenHistories to update.
     */
    limit?: number;
};
/**
 * ListenHistory updateManyAndReturn
 */
export type ListenHistoryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * The data used to update ListenHistories.
     */
    data: Prisma.XOR<Prisma.ListenHistoryUpdateManyMutationInput, Prisma.ListenHistoryUncheckedUpdateManyInput>;
    /**
     * Filter which ListenHistories to update
     */
    where?: Prisma.ListenHistoryWhereInput;
    /**
     * Limit how many ListenHistories to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ListenHistory upsert
 */
export type ListenHistoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * The filter to search for the ListenHistory to update in case it exists.
     */
    where: Prisma.ListenHistoryWhereUniqueInput;
    /**
     * In case the ListenHistory found by the `where` argument doesn't exist, create a new ListenHistory with this data.
     */
    create: Prisma.XOR<Prisma.ListenHistoryCreateInput, Prisma.ListenHistoryUncheckedCreateInput>;
    /**
     * In case the ListenHistory was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ListenHistoryUpdateInput, Prisma.ListenHistoryUncheckedUpdateInput>;
};
/**
 * ListenHistory delete
 */
export type ListenHistoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
    /**
     * Filter which ListenHistory to delete.
     */
    where: Prisma.ListenHistoryWhereUniqueInput;
};
/**
 * ListenHistory deleteMany
 */
export type ListenHistoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ListenHistories to delete
     */
    where?: Prisma.ListenHistoryWhereInput;
    /**
     * Limit how many ListenHistories to delete.
     */
    limit?: number;
};
/**
 * ListenHistory without action
 */
export type ListenHistoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListenHistory
     */
    select?: Prisma.ListenHistorySelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ListenHistory
     */
    omit?: Prisma.ListenHistoryOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ListenHistoryInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=ListenHistory.d.ts.map