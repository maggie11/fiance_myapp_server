import { LogService } from '../services/log.service'
import { ILogListParams } from '../types/log.type'
import { InjectUserInfo } from '../decorators/InjectUserInfo'
import { Log } from '../decorators/Log'
import res from '../config/response'

const logService = new LogService()

export class LogApi {
    @InjectUserInfo()
    async logList (context: any, params: ILogListParams) {
        const result = await logService.logList(params)
        return res.success(result)
    }
}