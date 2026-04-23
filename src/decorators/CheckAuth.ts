
import { find } from '../models/role.model'
import res from '../config/response'

export const CheckAuth = (code?: string): MethodDecorator => {
    return function(target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        if (!originalMethod) {
            throw new Error(`@InjectUserInfo 只能用于方法，${String(propertyKey)} 不是方法`);
        }

        descriptor.value = async function(...args: any[]): Promise<any> {
            const [context, params] = args
            const role = await find(context.user.roleId)
            if(!role) {
                return res.error({ code: 0, message: '无权限' })
            }
            if(role.permissions.indexOf(code ? code : propertyKey) > -1) {
                return await originalMethod.apply(this, args);
            }
            return res.error({ code: 0, message: '无权限' })
        }

        return descriptor
    }
}