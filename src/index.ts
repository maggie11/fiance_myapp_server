import apis from './apis'
import res from './config/response'

interface IEvent {
  action: 'login'
  data: any;
}

export const main = async (
  event: IEvent,
  context: any
) => {
    const { action, data } = event
    try {
        if(apis[action]) {
            return await apis[action](context, data)
        }
        return res.error({ code: 0, message: '未知的操作类型' })
    } catch (error) {
        console.log(error, 'error')
        return res.error({ code: 0, message: '异常' })
    }
};