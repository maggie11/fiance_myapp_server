export interface ILog {
    _id?: string;
    // 行为名称
    name?: string;
    // 操作人
    userId?: string;
    // 操作信息
    info?: any;
    // 操作结果
    result?: any;
    createTime?: number;
}

export interface ILogListParams {
    current: number;
    pageSize: number;
    name: string[];
    startTime: number;
    endTime: number;
    trueName: string;
}