export interface IUser {
    _id?: string;
    username?: string;
    password?: string;
    trueName?: string;
    // 提成百分比
    percent?: number;
    // 0 禁用 1 启用
    status?: 0 | 1;
    roleId?: string;
    // 删除状态 1 已删除 2 未删除
    deleteStatus?: 1 | 0;
    createTime?: number;
    updateTime?: number;
}

export interface ILoginParams {
    username: string;
    password: string;
}

export interface ICreateUserParams {
    username: string;
    roleId: string;
    trueName: string;
    percent: number
}

export interface IUpdateUserParams {
    _id: string;
    username: string;
    roleId: string;
    trueName: string;
    percent: number;
}

export interface IUserListParams {
    current: number;
    pageSize: number;
    username: string;
    trueName: string;
    roleId: string
}

export interface ISwitchUserParams {
    _id: string;
    status: 0 | 1;
}

export interface IUpdatePasswordParams {
    password: string;
}