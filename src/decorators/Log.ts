import { LogService } from '../services/log.service'

const logService = new LogService()

export const Log = (): MethodDecorator => {
    return function(target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        if (!originalMethod) {
            throw new Error(`@Log 只能用于方法，${String(propertyKey)} 不是方法`);
        }

        descriptor.value = async function(...args: any[]): Promise<any> {
            const [context, params] = args
            const { authorization, ...rest } = params
            const res = await originalMethod.apply(this, args);
            await logService.createLog({
                name: String(propertyKey),
                userId: context.user._id,
                info: rest,
                result: res,
            })
            return res
        }

        return descriptor
    }
}