import { find, create, update, list, allList } from '../models/user.model'
import { ICreateUserParams, ILoginParams, ISwitchUserParams, IUpdateUserParams, IUserListParams, IUpdatePasswordParams } from '../types/user.type'
import { generateAccessToken } from './auth.service'
import res from '../config/response'
import { RegExp } from '../config/db'
const md5 = require('md5')

export class UserService {
    /**
     * 登录
     * @param params 
     * @returns 
     */
    async login(context: any, params: ILoginParams) {
        const { username, password } = params
        const user: any = await find({
            username
        })
        if(!user) {
            return res.error({ code: 0, message: '用户不存在' })
        }
        if(user.password !== md5(password)) {
            return res.error({ code: 0, message: '用户密码不正确' })
        }
        if(user.status === 0) {
            return res.error({ code: 0, message: '用户已被禁用' })
        }
        delete user.password
        return res.success({
            userInfo: user,
            accessToken: generateAccessToken(user._id)
        })
    }

    /**
     * 创建用户
     * @param context 
     * @param params 
     * @returns 
     */
    async createUser(context: any, params: ICreateUserParams) {
        const { username } = params
        return await create({ 
            ...params,
            password: md5(username) 
        })
    }

    /**
     * 编辑用户
     * @param context 
     * @param params 
     * @returns 
     */
    async updateUser(context: any, params: IUpdateUserParams) {
        const { _id, ...rest } = params
        return await update(_id, rest)
    }

    /**
     * 查询用户
     * @param context 
     * @param params 
     * @returns 
     */
    async findUser(context: any, params: any) {
        return await find(params)
    }

    /**
     * 用户列表
     * @param context 
     * @param params 
     */
    async userList(context: any, params: IUserListParams) {
        const { current, pageSize, username, trueName, roleId } = params
        return await list(current, pageSize, {
            username: username ? new RegExp({ regexp: username, options: 'i' }) : undefined,
            trueName: trueName ? new RegExp({ regexp: trueName, options: 'i' }) : undefined,
            roleId
        })

    }

    /**
     * 启用/禁用用户
     * @param context 
     * @param params 
     */
    async switchUser(context: any, params: ISwitchUserParams) {
        const { _id, status } = params
        return await update(_id, { status })
    }

    /**
     * 重置用户密码
     * @param context 
     * @param params 
     */
    async resetPassword(context: any, params: { _id: string }) {
        const { _id } = params
        const user = await find({ _id })
        return await update(_id, { password: md5(user.username) }) 
    }

    /**
     * 修改密码
     * @param context 
     * @param params 
     */
    async updatePassword(context: any, params: IUpdatePasswordParams) {
        const { password } = params
        return await update(context.user._id, { password: md5(password) })
    }

    async allUserList() {
        return await allList({})
    }
}
