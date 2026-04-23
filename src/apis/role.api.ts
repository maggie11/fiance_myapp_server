import { RoleService } from '../services/role.service'
import { IAuthRoleParams, ICreateRoleParams, IUpdateRoleParams } from '../types/role.type'
import { InjectUserInfo } from '../decorators/InjectUserInfo'
import { Log } from '../decorators/Log'
import res from '../config/response'
import { CheckAuth } from '../decorators/CheckAuth'

const roleService = new RoleService()

export class RoleApi {
    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async createRole(context: any, params: ICreateRoleParams) {
        const { name } = params
        const result = await roleService.createRole({ name })
        if(result.id) {
            return res.success(result)
        }
        return res.error({ code: 0, message: '创建失败' })
    }

    @InjectUserInfo()
    async roleList(context: any) {
        const result = await roleService.roleList()
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async updateRole(context: any, params: IUpdateRoleParams) {
        const { _id, name } = params
        const result = await roleService.updateRole({ _id, name })
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async authRole(context: any, params: IAuthRoleParams) {
        const { _id, permissions } = params
        const result = await roleService.authRole({ _id, permissions })
        return res.success(result)
    }
}