export interface IProject {
    _id?: string;
    name?: string;
    // 结算金额
    settlement?: string;
    // 毛利润
    profit?: number;
    // 净利润
    netProfit?: number;
    // 项目提成
    bonus?: number;
    // 成本
    costAmount?: number;
    // 收入
    incomeAmount?: number
    // 活动地点
    location?: string;
    // 活动日期
    activityDate?: number;
    // 项目经理
    userId?: string;
    // 相关人员
    relateUserIds?: string[];
    // 人数
    scale?: number;
    // 备注
    remark?: string;
    // 状态 0 进行中 1 已完成
    status?: 0 | 1;
    // 是否回款 0 否 1 是
    isReturn?: 0 | 1;
    // 是否发放 0 否 1 是
    isSend?: 0 | 1;
    // 回款时间
    returnTime?: number;
    // 回款金额
    returnAmount?: number | any;
    // 结算单
    settlementDoc?: any[];
    // 合同
    contractDoc?: any[];
    // 删除状态 1 已删除 2 未删除
    deleteStatus?: 1 | 0;
    createTime?: number;
    updateTime?: number;
}

export interface ICreateProjectParams {
    name?: string;
    location?: string;
    scale?: number;
    activityDate?: number;
    settlement?: string;
    remark?: string;
    relateUserIds?: string[];
}

export interface IUpdateProjectParams {
    _id: string;
    name?: string;
    location?: string;
    scale?: number;
    activityDate?: number;
    settlement?: string;
    remark?: string;
    relateUserIds?: string[];
}

export interface IProjectListParams {
    current: number;
    pageSize: number;
    name: string;
    status: 0 | 1;
    isSend: 0 | 1;
    isReturn: 0 | 1;
}

export interface ISubmitSettlementDocParams {
    _id: string;
    settlementDoc: any[];
}

export interface ISubmitContractDocParams {
    _id: string;
    contractDoc: any[];
}

