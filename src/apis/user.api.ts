import { ICreateUserParams, ILoginParams, ISwitchUserParams, IUpdatePasswordParams, IUpdateUserParams, IUserListParams } from '../types/user.type'
import { UserService } from '../services/user.service'
import { InjectUserInfo } from '../decorators/InjectUserInfo'
import { find } from '../models/role.model'
import res from '../config/response'
import { Log } from '../decorators/Log'
import { CheckAuth } from '../decorators/CheckAuth'

const userService = new UserService()

export class UserApi {
    async login (context: any, params: ILoginParams) {
        return await userService.login(context, params)
    }

    @InjectUserInfo()
    async getUserInfo(context: any, params: any) {
        const roleInfo = await find(context.user.roleId)
        return res.success({
            ...context.user,
            roleInfo
        })
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async createUser(context: any, params: ICreateUserParams) {
        const user = await userService.findUser(context, { username: params.username })
        if(user) {
            return res.error({ code: 0, message: '用户名已存在' })
        }
        const result = await userService.createUser(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async updateUser(context: any, params: IUpdateUserParams) {
        const result = await userService.updateUser(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async userList(context: any, params: IUserListParams) {
        const result = await userService.userList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async switchUser(context: any, params: ISwitchUserParams) {
        const result = await userService.switchUser(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async resetPassword(context: any, params: { _id: string }) {
        const result = await userService.resetPassword(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @Log()
    async updatePassword(context: any, params: IUpdatePasswordParams) {
        const result = await userService.updatePassword(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async allUserList(context: any) {
        const result = await userService.allUserList()
        return res.success(result)
    }
}
