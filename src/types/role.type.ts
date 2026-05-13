export interface IRole {
    _id?: string;
    // 角色名称
    name?: string;
    // 角色权限
    permissions?: string[];
    // 删除状态 1 已删除 0 未删除
    deleteStatus?: 1 | 0;
    createTime?: number;
    updateTime?: number;
}

export interface ICreateRoleParams {
    name: string
}

export interface IUpdateRoleParams {
    _id: string
    name: string
}

export interface IAuthRoleParams {
    _id: string
    permissions: string[]
}

export interface IRoleDetail {
    _id: string
}
