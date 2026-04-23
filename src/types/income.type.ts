export interface IIncome {
    _id?: string;
    // 抬头
    title?: string;
    // 税号
    taxNo?: string;
    // 内容
    content?: string;
    // 性质 1 普票 2 专票
    type?: 1 | 2;
    // 开票金额
    ticketAmount?: string;
    // 实际金额
    trueAmount?: string;
    // 备注
    remark?: string;
    // 审核状态 0 待提交 1 待审核 2 审核通过 3 审核拒绝
    status?: 0 | 1 | 2 | 3;
    // 拒绝原因
    reason?: string;
    // 发票
    ticket?: any[];
    // 是否回款 0 否 1 是
    isReturn?: 0 | 1;
    // 回款时间
    returnTime?: number;
    projectId?: string;
    // 申请人
    userId?: string;
    // 审核人
    checkUserId?: string;
    // 删除状态 1 已删除 2 未删除
    deleteStatus?: 1 | 0;
    createTime?: number;
    updateTime?: number;
}

export interface ICreateIncomeParams {
    title: string;
    taxNo: string;
    content: string;
    type: 1 | 2;
    ticketAmount: string;
    trueAmount: string;
    remark?: string;
    projectId: string;
}

export interface IUpdateIncomeParams {
    _id: string;
    title: string;
    taxNo: string;
    content: string;
    type: 1 | 2;
    ticketAmount: string;
    trueAmount: string;
    remark?: string;
    projectId?: string;
}

export interface IIncomeListParams {
    current: number;
    pageSize: number;
    projectId?: string;
    title?: string;
    taxNo?: string;
    content?: string;
    status?: 0 | 1 | 2 | 3;
    isReturn?: 0 | 1;
    trueName?: string; 
    projectName?: string;
}

export interface ICheckIncomeParams {
    _id: string;
    isPass: 0 | 1;
    reason?: string 
}

export interface ISubmitIncomeTicketParams {
    _id: string;
    ticket: any[];
}
