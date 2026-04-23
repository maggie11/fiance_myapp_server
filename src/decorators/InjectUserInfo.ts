import { extractToken, verifyToken } from '../services/auth.service'
import { find } from '../models/user.model'
import res from '../config/response'

export const InjectUserInfo = (): MethodDecorator => {
    return function(target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        if (!originalMethod) {
            throw new Error(`@InjectUserInfo 只能用于方法，${String(propertyKey)} 不是方法`);
        }

        descriptor.value = async function(...args: any[]): Promise<any> {
            const [context, params, ...rest] = args
            const { authorization, ...restParams } = params
            const token = extractToken(authorization);
            if(!token) {
                return res.error({ code: 401, message: '未提供访问令牌' })
            }
            const decoded = verifyToken(token);
            if(!decoded || decoded.type !== 'access') {
                return res.error({ code: 401, message: '无效的访问令牌' })
            }
            const user = await find({ _id: decoded.userId })
            if(!user) {
                return res.error({ code: 401, message: '无效的访问令牌' })
            }
            if(user.status === 0) {
                return res.error({ code: 401, message: '该用户已被停用' })
            }
            context.user = user
            const newArgs = [context, restParams, ...rest];
            return await originalMethod.apply(this, newArgs);
        }

        return descriptor
    }
}