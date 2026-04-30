export interface ICost {
    _id?: string;
    name?: string
    // 类型 1 对公 2 对私 3 提成 4 其他 5 发票税点 6 高开
    type?: 1 | 2 | 3 | 4 | 5 | 6;
    // 打款单位
    sendCompany?: string;
    // 汇款名称
    receiveName?: string;
    // 汇款账号
    receiveNo?: string;
    // 开户行
    deposit?: string;
    // 供应商
    company?: string;
    // 付款金额
    truePay?: number;
    // 税点
    taxPercent?: number;
    // 内容
    content?: string;
    // 备注
    remark?: string;
    // 附件
    attachment?: any;
    // 审核状态 0 待提交 1 待审核 2 审核通过 3 审核拒绝
    status?: 0 | 1 | 2 | 3;
    // 拒绝原因
    reason?: string;
    // 操作凭证
    lincense?: any;
    // 已支付
    paid?: any;
    // 未支付
    unPaid?: any;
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

export interface ICreateCostParams {
    name: string;
    type: 1 | 2 | 3 | 4 | 5 | 6;
    sendCompany?: string;
    receiveName?: string;
    receiveNo?: string;
    company: string;
    truePay: number;
    remark?: string;
    deposit?: string;
    attachment?: any;
    projectId: string;
    taxPercent?: number;
    content?: string;
}

export interface IUpdateCostParams {
    _id: string;
    name: string;
    type: 1 | 2 | 3 | 4 | 5 | 6;
    sendCompany?: string;
    receiveName?: string;
    receiveNo?: string;
    company: string;
    truePay: number;
    remark?: string;
    deposit?: string;
    attachment?: any;
    projectId: string;
    taxPercent?: number;
    content?: string;
}

export interface ICostListParams {
    current: number;
    pageSize: number;
    projectId?: string;
    name?: string;
    type?: 1 | 2 | 3 | 4 | 5 | 6;
    status?: 0 | 1 | 2 | 3;
    company?: string;
    trueName?: string; 
    projectName?: string;
}

export interface ICheckCostParams {
    _id: string;
    isPass: 0 | 1;
    reason?: string 
}

export interface ISubmitCostLincenseParams {
    _id: string;
    lincense: any[];
    paid: number;
}
