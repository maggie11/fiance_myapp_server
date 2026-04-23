import { create, update, list } from '../models/role.model'
import { IAuthRoleParams, ICreateRoleParams, IRoleDetail, IUpdateRoleParams } from '../types/role.type'

export class RoleService {
    /**
     * 创建角色
     * @param params 
     * @returns 
     */
    async createRole (params: ICreateRoleParams) {
        return await create(params)
    }

    /**
     * 编辑角色
     * @param params 
     * @returns 
     */
    async updateRole (params: IUpdateRoleParams) {
        const { _id, name } = params
        return await update(_id, { name })
    }

    /**
     * 角色列表
     * @returns 
     */
    async roleList () {
        return await list()
    }

    /**
     * 授权
     * @param params 
     * @returns 
     */
    async authRole (params: IAuthRoleParams) {
        const { _id, permissions } = params
        return await update(_id, { permissions })
    }
}