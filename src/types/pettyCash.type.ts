export interface IPettyCash {
    _id?: string;
    // 类型 1 领取 2 返还
    type?: 1 | 2;
    // 金额
    amount?: number;
    // 审核状态 0 待提交 1 待审核 2 审核通过 3 审核拒绝
    status?: 0 | 1 | 2 | 3;
    // 拒绝原因
    reason?: string;
    // 打款凭证
    lincense?: any[];
    projectId?: string;
    // 附件
    attachment?: any;
    // 申请人
    userId?: string;
    // 审核人
    checkUserId?: string;
    // 是否打款 0 否 1 是
    isSend?: 0 | 1;
    // 打款金额
    paid?: number;
    // 打款时间
    sendTime?: number;
    // 删除状态 1 已删除 2 未删除
    deleteStatus?: 1 | 0;
    createTime?: number;
    updateTime?: number;
}

export interface ICreatePettyCashParams {
    type: 1 | 2;
    amount: number;
    projectId: string;
    attachment: any;
}

export interface IUpdatePettyCashParams {
    _id: string;
    type: 1 | 2;
    amount: number;
    projectId: string;
    attachment: any;
}

export interface IPettyCashListParams {
    current: number;
    pageSize: number;
    trueName?: string;
    projectName?: string;
    projectId?: string;
    type?: 1 | 2;
    status?: 0 | 1 | 2 | 3;
    isSend?: 0 | 1;
}

export interface ICheckPettyCashParams {
    _id: string;
    isPass: 0 | 1;
    reason?: string 
}

export interface ISubmitPettyCashLincenseParams {
    _id: string;
    lincense: any[];
    paid: number;
}
