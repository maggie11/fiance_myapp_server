export interface ISale {
    _id?: string;
    // 商机名称
    name?: string;
    // 客户名称
    customName?: string;
    userId?: string;
    // 活动类型 0 会务 1 团建出游 2 广告传媒 3 其他综合
    type?: 0 | 1 | 2 | 3;
    // 客户联系人
    contactName?: string;
    // 客户电话
    contactPhone?: string;
    // 客户等级 0 A 1 B 2 C
    level?: 0 | 1 | 2;
    // 当前阶段 0 初步接触 1 方案确认 2 准备落地 3 丢标
    status?: 0 | 1 | 2 | 3;
    // 预计金额
    amount?: number;
    // 删除状态 1 已删除 0 未删除
    deleteStatus?: 1 | 0;
    createTime?: number;
    updateTime?: number;
}

export interface ICreateSaleParams {
    name?: string;
    customName?: string;
    type?: 0 | 1 | 2 | 3;
    contactName?: string;
    contactPhone?: string;
    level?: 0 | 1 | 2;
    amount?: number;
}

export interface IUpdateSaleParams {
    _id: string;
    name?: string;
    customName?: string;
    type?: 0 | 1 | 2 | 3;
    contactName?: string;
    contactPhone?: string;
    level?: 0 | 1 | 2;
    amount?: number;
}

export interface ISaleListParams {
    current: number;
    pageSize: number;
    name?: string;
    trueName?: string;
    customName?: string;
    type?: 0 | 1 | 2 | 3;
    level?: 0 | 1 | 2;
    status?: 0 | 1 | 2 | 3;
}

export interface ISaleStatisticsParams {
    startDate: number;
    endDate: number
}