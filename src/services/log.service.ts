import { create, list } from '../models/log.model'
import { allList } from '../models/user.model'
import { ILog, ILogListParams } from '../types/log.type';
import { RegExp, _ } from '../config/db'

export class LogService {
    async createLog (params: ILog) {
        return create(params)
    }

    async logList (params: ILogListParams) {
        const { startTime, endTime, current, pageSize, name = [], trueName } = params
        const search: any = {}
        if (trueName) {
            const list = await allList({ trueName: new RegExp({ regexp: trueName, options: 'i' }) })
            search.userId = { $in: list?.map(v => v._id) || [] }
        }
        if(startTime) {
            search.createTime = _.gte(startTime)
            if(endTime) {
                search.createTime = _.gte(startTime).and(_.lte(endTime))
            }
        } else {
            if(endTime) {
                search.createTime = _.lte(endTime)
            }
        }
        if(name.length) {
            search.name = { $in: name }
        }
        return list(current, pageSize, {
            ...search,
        })
    }
}